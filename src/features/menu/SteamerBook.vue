<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { createSteam } from './steam'
import { markSceneSeen } from './sceneState'

const opened = defineModel<boolean>({ required: true })
const emit = defineEmits<{ reveal: [] }>()
const cover = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const steamer = ref<HTMLElement>()
const veiled = ref(false)
// The scene is skipped entirely when the menu starts open (valid hash, scene already seen),
// is opened from outside (e.g. "Mi pedido"), or the visitor skips it.
const instant = ref(opened.value)
const revealed = ref(opened.value)
const opening = ref(false)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const timers: ReturnType<typeof setTimeout>[] = []
let steam: ReturnType<typeof createSteam> | undefined

function focusCover() {
  // With the scene skipped the cover is hidden, so focus goes to the menu heading instead.
  if (instant.value) document.getElementById('menu-title')?.focus({ preventScroll: true })
  else cover.value?.focus()
}

defineExpose({ focusCover })

const dragging = ref(false)
const progress = ref(0)
const openingProgress = ref(0)
let touch: { id: number; x: number; y: number } | undefined
let moved = false

function startDrag(event: PointerEvent) {
  moved = false
  if (opened.value || event.pointerType === 'mouse' || !event.isPrimary) return
  touch = { id: event.pointerId, x: event.clientX, y: event.clientY }
}

function moveDrag(event: PointerEvent) {
  if (event.pointerId !== touch?.id) return
  const dy = event.clientY - touch.y
  const dx = Math.abs(event.clientX - touch.x)
  moved ||= Math.max(dx, Math.abs(dy)) > 12
  if (!moved || reduced.matches) return
  dragging.value = true
  progress.value = dy > dx ? Math.min(1, dy / 110) : 0
}

function resetDrag() {
  touch = undefined
  dragging.value = false
  progress.value = 0
}

function endDrag(event: PointerEvent) {
  if (event.pointerId !== touch?.id) return
  const dy = event.clientY - touch.y
  const dx = Math.abs(event.clientX - touch.x)
  moved ||= Math.max(dx, Math.abs(dy)) > 12
  if (dy >= 72 && dy > dx * 1.25) openMenu()
  resetDrag()
}

function touchCover(event: MouseEvent) {
  // A second tap while the scene plays ends it instead of being ignored.
  if (opening.value) {
    skip()
    return
  }
  if (opened.value) {
    if (!instant.value) reveal()
    return
  }
  if (!moved || event.detail === 0) openMenu()
}

function later(ms: number, run: () => void) {
  timers.push(setTimeout(run, ms))
}

function clearTimers() {
  timers.forEach(clearTimeout)
  timers.length = 0
}

function unlockScroll() {
  document.documentElement.classList.remove('scene-lock')
}

function reveal() {
  unlockScroll()
  revealed.value = true
  if (location.hash === '#pedido' && document.activeElement !== cover.value) return
  emit('reveal')
}

function finish() {
  opening.value = false
  removeEventListener('pointerdown', skipOnPress, true)
}

// Any press before the menu is revealed ends the scene. After that the menu is already usable.
function skipOnPress() {
  if (opening.value && !revealed.value) skip()
}

function skip() {
  if (!opening.value) return
  clearTimers()
  veiled.value = false
  instant.value = true
  finish()
  reveal()
}

// "Ir directo a la carta": no scene at all.
function goDirect() {
  markSceneSeen()
  instant.value = true
  revealed.value = true
  opened.value = true
  unlockScroll()
  emit('reveal')
}

// V1: let the hand lift the lid before tinting the frame. Keep the menu usable at 450ms.
function openMenu() {
  if (opened.value) return
  openingProgress.value = progress.value
  markSceneSeen()
  opened.value = true
  cover.value?.focus({ preventScroll: true })
  if (reduced.matches) {
    reveal()
    return
  }
  opening.value = true
  document.documentElement.classList.add('scene-lock')
  addEventListener('pointerdown', skipOnPress, true)
  later(120, () => steam?.burst(23))
  later(320, () => { veiled.value = true })
  later(450, reveal)
  later(480, () => { veiled.value = false })
  later(900, finish)
  // Watchdog: scroll is never left locked, whatever happens to the scene.
  later(1600, unlockScroll)
}

watch(opened, open => {
  steam?.set(open ? 'open' : 'idle')
  // Opened from outside the scene (e.g. the "Mi pedido" link): no scene.
  if (open && !opening.value && !revealed.value) {
    markSceneSeen()
    instant.value = true
    revealed.value = true
  }
})

watch(instant, skipped => {
  if (skipped) {
    steam?.destroy()
    steam = undefined
  }
})

function syncSteam() {
  if (reduced.matches) {
    steam?.destroy()
    steam = undefined
    if (opening.value && revealed.value) {
      clearTimers()
      veiled.value = false
      finish()
    } else {
      skip()
    }
    return
  }
  if (instant.value || steam || !canvas.value) return
  steam = createSteam(canvas.value, () => steamer.value?.getBoundingClientRect())
  steam.set(opened.value ? 'open' : 'idle')
}

onMounted(() => {
  if (instant.value) markSceneSeen()
  reduced.addEventListener('change', syncSteam)
  syncSteam()
})

onUnmounted(() => {
  reduced.removeEventListener('change', syncSteam)
  clearTimers()
  removeEventListener('pointerdown', skipOnPress, true)
  steam?.destroy()
  unlockScroll()
})
</script>

<template>
  <div class="menu-book-stage">
    <details class="menu-book" :open="opened" :class="{ dragging, revealed, instant }" :style="{ '--p': progress, '--opening-p': openingProgress }">
      <summary ref="cover" @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="endDrag" @pointercancel="resetDrag" @click.prevent="touchCover">
        <canvas v-if="!instant" ref="canvas" aria-hidden="true" class="steam-canvas"></canvas>
        <span aria-hidden="true" class="scene-eyebrow">
          <span class="scene-seal" lang="zh-Hant">餃子</span>
          <span>Recién salido del vapor</span>
        </span>
        <span v-if="!instant" ref="steamer" aria-hidden="true" class="steamer">
          <span class="st-shadow"></span>
          <img class="st-basket" src="/assets/steamer-basket.webp" srcset="/assets/steamer-basket-640.webp 640w, /assets/steamer-basket.webp 1200w"
            sizes="min(80vw, 56svh, 440px)" width="1200" height="624" alt="" decoding="async">
          <span class="st-lid">
            <img class="st-lid-photo" src="/assets/steamer-lid.webp" srcset="/assets/steamer-lid-640.webp 640w, /assets/steamer-lid.webp 1200w"
              sizes="min(81vw, 57svh, 445px)" width="1200" height="454" alt="" decoding="async">
            <img class="st-hand" src="/assets/steamer-hand.webp" srcset="/assets/steamer-hand-480.webp 480w, /assets/steamer-hand.webp 768w"
              sizes="min(51vw, 36svh, 281px)" width="768" height="512" alt="" decoding="async">
          </span>
        </span>
        <span aria-hidden="true" class="touch-cue">Toca o desliza hacia abajo</span>
        <span class="basket-label open-label">Abrir la carta de Dumplings Tap</span>
        <span class="basket-label close-label">Ir a la carta</span>
      </summary>
      <span aria-hidden="true" class="steam-veil" :class="{ on: veiled }"></span>
      <slot />
    </details>
    <!-- Outside <details>: its content is hidden while the book is closed. -->
    <div v-if="!opened" class="scene-skip">
      <button class="scene-skip-button" type="button" @click="goDirect">Ir directo a la carta</button>
    </div>
  </div>
</template>
