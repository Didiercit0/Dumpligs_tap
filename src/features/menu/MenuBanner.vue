<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { highlights } from './highlights'

const rotationDelay = 3500
const banner = ref<HTMLElement>()
const title = ref<HTMLElement>()
const index = ref(0)
const photoIndex = ref(0)
const photos = ref(new Map([[0, false]]))
const current = computed(() => highlights[index.value])
const visible = ref(false)
const tabVisible = ref(!document.hidden)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const reducedMotion = ref(motion.matches)
const focused = ref(false)
const hovered = ref(false)
const autoplay = computed(() => highlights.length > 1 && visible.value && tabVisible.value
  && !reducedMotion.value && !focused.value && !hovered.value)
let observer: IntersectionObserver | undefined
let timer: ReturnType<typeof setTimeout> | undefined

function schedule() {
  clearTimeout(timer)
  if (!autoplay.value) return
  timer = setTimeout(() => {
    step(1)
    schedule()
  }, rotationDelay)
}

watch(autoplay, playing => {
  if (playing) {
    highlights.forEach((_, position) => {
      if (!photos.value.has(position)) photos.value.set(position, false)
    })
  }
  schedule()
})

function step(offset: number) {
  index.value = (index.value + offset + highlights.length) % highlights.length
  if (photos.value.get(index.value)) photoIndex.value = index.value
  else if (!photos.value.has(index.value)) photos.value.set(index.value, false)
}

function navigate(offset: number) {
  step(offset)
  schedule()
}

function photoLoaded(position: number) {
  photos.value.set(position, true)
  if (position === index.value) photoIndex.value = position
}

function photoFailed(position: number) {
  photos.value.delete(position)
  if (position === index.value) photoIndex.value = -1
}

function updateFocus(target: EventTarget | null) {
  focused.value = target instanceof HTMLElement && banner.value?.contains(target) === true && target.matches('a, button')
}

function setHover(event: PointerEvent, value: boolean) {
  if (event.pointerType === 'mouse') hovered.value = value
}

function updateVisibility() {
  tabVisible.value = !document.hidden
}

function updateMotion(event: MediaQueryListEvent) {
  reducedMotion.value = event.matches
}

onMounted(() => {
  if (banner.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.intersectionRatio >= 0.2
    }, { threshold: 0.2 })
    observer.observe(banner.value)
  }
  document.addEventListener('visibilitychange', updateVisibility)
  motion.addEventListener('change', updateMotion)
})

onUnmounted(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', updateVisibility)
  motion.removeEventListener('change', updateMotion)
  clearTimeout(timer)
})

function reveal() {
  title.value?.focus({ preventScroll: true })
  banner.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
}

defineExpose({ reveal })
</script>

<template>
  <header ref="banner" class="menu-banner" @focusin="updateFocus($event.target)" @focusout="updateFocus($event.relatedTarget)">
    <div class="menu-banner-photos" aria-hidden="true">
      <template v-for="(slide, position) in highlights" :key="slide.title">
        <img v-if="photos.has(position)" :src="slide.image" :srcset="slide.srcset" sizes="100vw" alt=""
          :loading="position === 0 ? 'lazy' : 'eager'" decoding="async" :class="{ 'is-current': position === photoIndex }"
          @load="photoLoaded(position)" @error="photoFailed(position)">
      </template>
    </div>
    <div class="menu-banner-inner">
      <h1 id="menu-title" ref="title" tabindex="-1">La <em>carta.</em></h1>

      <div v-if="current" class="menu-banner-slide">
        <div class="menu-banner-live" :aria-live="autoplay ? 'off' : 'polite'" aria-atomic="true">
          <div :key="current.title" class="menu-banner-feature">
            <p v-if="current.note" class="menu-banner-note">{{ current.note }}</p>
            <p class="menu-banner-title">{{ current.title }}</p>
            <p class="menu-banner-price">{{ current.detail }} · <strong>${{ current.price }} MXN</strong></p>
          </div>
        </div>
        <a class="menu-banner-link" :href="current.href"
          @pointerenter="setHover($event, true)" @pointerleave="setHover($event, false)">{{ current.linkLabel }}</a>
      </div>

      <div v-if="highlights.length > 1" class="menu-banner-controls" role="group" aria-label="Controles de destacados"
        @pointerenter="setHover($event, true)" @pointerleave="setHover($event, false)">
        <button type="button" aria-label="Destacado anterior" @click="navigate(-1)">‹</button>
        <span aria-hidden="true">{{ index + 1 }} / {{ highlights.length }}</span>
        <button type="button" aria-label="Siguiente destacado" @click="navigate(1)">›</button>
      </div>
    </div>
  </header>
</template>
