<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { sections } from './catalog'
import DishRow from './DishRow.vue'
import MenuBanner from './MenuBanner.vue'

const props = defineProps<{ lines: { name: string; quantity: number }[] }>()
const emit = defineEmits<{ change: [name: string, delta: 1 | -1] }>()
const banner = ref<InstanceType<typeof MenuBanner>>()
const index = ref<HTMLElement>()
const active = ref(sections[0]?.id ?? '')
const quantities = computed(() => new Map(props.lines.map(line => [line.name, line.quantity])))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function reveal() {
  banner.value?.reveal()
}

defineExpose({ reveal })

// Active category: the last section whose top has passed the sticky index (the last one at the page end).
// A tab press pins its category until the page stops scrolling, so a smooth scroll that crosses other
// sections does not make the highlight flicker.
let frame = 0
let pinned = false
let pinTimer: ReturnType<typeof setTimeout> | undefined

function centerTab() {
  const nav = index.value
  const tab = nav?.querySelector<HTMLElement>('[aria-current="true"]')
  if (!nav || !tab) return
  const left = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2
  // Only the strip scrolls (never the page), so the highlight cannot cause a jump.
  nav.scrollTo({ left: Math.max(0, left), behavior: reduced.matches ? 'auto' : 'smooth' })
}

function setActive(id: string) {
  if (id === active.value) return
  active.value = id
  void nextTick(centerTab)
}

function update() {
  frame = 0
  const nav = index.value
  if (pinned || !nav || !nav.getClientRects().length) return // the menu is still closed
  const edge = nav.offsetHeight + 24
  let current = sections[0]?.id ?? ''
  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (el && el.getBoundingClientRect().top <= edge) current = section.id
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1]?.id ?? current
  setActive(current)
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

function release() {
  pinned = false
  clearTimeout(pinTimer)
  removeEventListener('scrollend', release)
  schedule()
}

function pick(id: string) {
  pinned = true
  setActive(id)
  addEventListener('scrollend', release, { once: true })
  clearTimeout(pinTimer)
  pinTimer = setTimeout(release, 1600)
}

onMounted(() => {
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  schedule()
})

onUnmounted(() => {
  removeEventListener('scroll', schedule)
  removeEventListener('resize', schedule)
  removeEventListener('scrollend', release)
  cancelAnimationFrame(frame)
  clearTimeout(pinTimer)
})
</script>

<template>
  <div class="menu-content">
    <MenuBanner ref="banner" />
    <nav ref="index" class="carta-index" aria-label="Categorías de la carta">
      <a v-for="section in sections" :key="section.id" :href="'#' + section.id"
        :aria-current="active === section.id ? 'true' : undefined" @click="pick(section.id)">{{ section.nav }}</a>
    </nav>
    <section v-for="section in sections" :id="section.id" :key="section.id" class="carta-section">
      <header>
        <img v-if="section.image" :src="section.image" width="100" height="80" alt="" loading="lazy">
        <div>
          <h2>{{ section.title }}</h2>
          <p v-if="section.note">{{ section.note }}</p>
        </div>
      </header>
      <ul>
        <DishRow v-for="dish in section.dishes" :key="dish.product" :dish="dish" :quantities="quantities"
          @change="(name, delta) => emit('change', name, delta)" />
      </ul>
    </section>
  </div>
</template>
