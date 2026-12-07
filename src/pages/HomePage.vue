<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import HomeFeaturedDishes from './HomeFeaturedDishes.vue'
import { branches, branchDirections } from '../data/branches'

// One map per branch, opened on demand: each embed uses the same search text as that branch's "Cómo llegar".
const mapsShown = ref<Record<string, boolean>>({})
function mapSrc(mapSearch: string) {
  return 'https://maps.google.com/maps?q=' + encodeURIComponent(mapSearch) + '&z=16&output=embed'
}

// The first plume of steam over the plate plays once and is then removed from the page.
const steam = ref(matchMedia('(prefers-reduced-motion: no-preference)').matches)
const localVideo = ref<HTMLVideoElement>()
const showVideoPoster = ref(false)

// Mobile menu sheet: focus moves into it, Tab stays inside it, Escape closes it and the focus returns to the button.
const open = ref(false)
const navImmediate = ref(false)
const header = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()
const sheet = ref<HTMLElement>()
const wide = matchMedia('(min-width: 48rem)')

function setOpen(value: boolean, restoreFocus = true) {
  open.value = value
  document.documentElement.classList.toggle('nav-open', value)
  if (value) void nextTick(() => sheet.value?.querySelector<HTMLElement>('a')?.focus())
  else if (restoreFocus) toggle.value?.focus()
}

function toggleNav(event: MouseEvent) {
  navImmediate.value = event.detail === 0
  setOpen(!open.value)
}

function onKey(event: KeyboardEvent) {
  if (!open.value) return
  if (event.key === 'Escape') {
    navImmediate.value = true
    setOpen(false)
    return
  }
  if (event.key !== 'Tab' || !toggle.value || !sheet.value) return
  const items = [toggle.value, ...sheet.value.querySelectorAll<HTMLElement>('a')]
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
}

function onWide() {
  if (wide.matches && open.value) setOpen(false, false)
}

async function followSheetLink(event: MouseEvent) {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const hash = link.getAttribute('href')
  if (!hash?.startsWith('#')) {
    setOpen(false)
    return
  }

  event.preventDefault()
  setOpen(false, false)
  await nextTick()
  const section = document.getElementById(hash.slice(1))
  section?.focus({ preventScroll: true })
  if (location.hash !== hash) location.hash = hash
  else section?.scrollIntoView()
}

// Section that is on screen, for the active link of the header.
const active = ref('')
let spy: IntersectionObserver | undefined
let posterObserver: IntersectionObserver | undefined
let headerSize: ResizeObserver | undefined

onMounted(() => {
  addEventListener('keydown', onKey)
  wide.addEventListener('change', onWide)
  if (header.value && 'ResizeObserver' in window) {
    headerSize = new ResizeObserver(([entry]) => {
      const height = entry.target.getBoundingClientRect().height
      document.documentElement.style.setProperty('--nav-h', `${Math.ceil(height)}px`)
    })
    headerSize.observe(header.value)
  }
  if (!('IntersectionObserver' in window)) {
    showVideoPoster.value = true
    return
  }
  if (localVideo.value) {
    posterObserver = new IntersectionObserver(([entry], observer) => {
      if (entry.isIntersecting) {
        showVideoPoster.value = true
        observer.disconnect()
      }
    }, { rootMargin: '300px' })
    posterObserver.observe(localVideo.value)
  }
  spy = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = ['cocina', 'ubicacion', 'pedidos'].includes(entry.target.id) ? entry.target.id : ''
    }
  }, { rootMargin: '-45% 0px -50% 0px' })
  for (const id of ['hero', 'carta', 'cocina', 'ubicacion', 'pedidos']) {
    const el = document.getElementById(id)
    if (el) spy.observe(el)
  }
})

onUnmounted(() => {
  removeEventListener('keydown', onKey)
  wide.removeEventListener('change', onWide)
  spy?.disconnect()
  posterObserver?.disconnect()
  headerSize?.disconnect()
  document.documentElement.style.removeProperty('--nav-h')
  document.documentElement.classList.remove('nav-open')
})
</script>

<template>

<a class="skip" href="#contenido">Saltar al contenido</a>
<header ref="header" class="site-header" id="inicio">
<div class="wrap nav">
<a aria-label="Dumplings Tap, inicio" class="brand" href="#inicio">
<img alt="" class="brand-mark" height="112" src="/assets/logo-sello.svg" width="112"/>
<span class="brand-name"><span>Dumplings</span><span>Tap</span></span>
</a>
<nav aria-label="Principal" class="nav-main">
<a href="#cocina" :aria-current="active === 'cocina' ? 'location' : undefined">La cocina</a>
<a href="menu.html">Menú</a>
<a href="#ubicacion" :aria-current="active === 'ubicacion' ? 'location' : undefined">Ubicación</a>
<a href="#pedidos" :aria-current="active === 'pedidos' ? 'location' : undefined">Pedidos</a>
</nav>
<a class="button nav-cta" href="menu.html">Armar mi pedido</a>
<div class="nav-compact">
<a class="button nav-cta" href="menu.html">Pedir</a>
<button ref="toggle" class="nav-toggle" type="button" aria-controls="nav-sheet" :aria-expanded="open"
  :aria-label="open ? 'Cerrar el menú' : 'Abrir el menú'" @click="toggleNav">
<svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 22 22"><path d="M3 6h16M3 11h16M3 16h16" /></svg>
</button>
</div>
</div>
<div id="nav-sheet" ref="sheet" class="nav-sheet" :class="{ 'is-open': open, 'is-immediate': navImmediate }" :inert="!open">
<nav aria-label="Menú del sitio" @click="followSheetLink">
<a href="menu.html">Menú</a>
<a href="#cocina">La cocina</a>
<a href="#ubicacion">Ubicación</a>
<a href="#pedidos">Pedidos</a>
<a class="nav-sheet-cta" href="#ubicacion">Cómo llegar</a>
</nav>
</div>
</header>
<main id="contenido" tabindex="-1" :inert="open || undefined">
<section aria-labelledby="hero-title" class="hero" id="hero">
<div class="wrap hero-inner">
<div class="hero-copy">
<p class="eyebrow"><span></span> RECETA ORIGINAL CHINA</p>
<h1 id="hero-title">Dumplings<br/><em>hechos<br class="title-break"/> en casa.</em></h1>
<p class="intro">¿Se te antojaron unos dumplings? Explora la carta y haz tu pedido por WhatsApp.</p>
<div class="actions">
<a class="button primary" href="menu.html">Armar mi pedido</a>
</div>
<p class="hero-fact"><span>Tapachula · Martes a domingo</span> <span>Desde las 12:00&nbsp;p.&nbsp;m. · Pedidos por WhatsApp</span></p>
</div>
<figure class="hero-photo">
<div class="photo-frame"><span v-if="steam" class="hero-steam" aria-hidden="true" @animationend="steam = false" @animationcancel="steam = false"><i></i><i></i></span><img alt="Plato de Dumplings Tap con dumplings, fideos y cebollín" fetchpriority="high" height="1080" src="/assets/platillos/portada-fideos.webp" srcset="/assets/platillos/portada-fideos-768.webp 768w, /assets/platillos/portada-fideos.webp 1440w" sizes="(max-width: 700px) calc(100vw - 40px), min(44vw, 590px)" width="1440"/></div>
<figcaption><span lang="zh">饺子</span><span>DUMPLINGS TAP<br/>HECHOS EN CASA</span></figcaption>
</figure>
</div>
<div class="rail" aria-hidden="true"></div>
</section>
<HomeFeaturedDishes />
<section aria-labelledby="kitchen-title" class="kitchen" id="cocina" tabindex="-1">
  <div class="wrap kitchen-inner" data-reveal>
    <div class="kitchen-gallery">
      <div class="kitchen-copy">
        <h2 id="kitchen-title">La <em>casa.</em></h2>
        <p>Dumplings, ramen y fideos en Tapachula.</p>
        <a class="text-link" href="https://www.instagram.com/dumplingstap/">Ver @dumplingstap</a>
      </div>
      <a class="kitchen-lead" href="https://www.instagram.com/dumplingstap/p/DgZ-C4akYrf/">
        <img src="/assets/equipo-local.webp" width="640" height="480" alt="Una persona con delantal rojo prepara bebidas junto a las mesas del restaurante" loading="lazy" decoding="async">
        <span>El equipo de Dumplings Tap</span>
      </a>
      <figure>
        <video ref="localVideo" controls playsinline preload="none" width="540" height="960"
          :poster="showVideoPoster ? '/assets/mesa-local.webp' : undefined" aria-labelledby="mesa-local-caption">
          <source src="/assets/mesa-local.mp4" type="video/mp4">
        </video>
        <figcaption id="mesa-local-caption">Alrededor de la mesa</figcaption>
      </figure>
      <figure>
        <img src="/assets/servicio-local.webp" width="768" height="1022" alt="Una persona del equipo sirve una bandeja con fideos, dumplings y caldo" loading="lazy" decoding="async">
        <figcaption>Listo para servir</figcaption>
      </figure>
    </div>
    <ul class="kitchen-stills" aria-label="Más fotos de Dumplings Tap">
      <li>
        <figure>
          <img class="kitchen-guests" src="/assets/comensales-ramen-dumplings.webp" width="960" height="1280" alt="Dos comensales sostienen fideos y un dumpling con palillos junto a una vaporera de bambú" loading="lazy" decoding="async">
          <figcaption>Ramen y dumplings para compartir</figcaption>
        </figure>
      </li>
      <li>
        <figure>
          <img src="/assets/platillos/fideos-salteados-kafeto.webp" width="800" height="800" alt="Fideos salteados con dumplings y una vaporera de bambú al fondo" loading="lazy" decoding="async">
          <figcaption>Fideos salteados con dumplings</figcaption>
        </figure>
      </li>
      <li>
        <figure>
          <img src="/assets/platillos/shiori-bao-bulltap-casa.webp" width="800" height="800" alt="Bocados dorados de Shiori Bao y Bulltap alrededor de un tazón de salsa" loading="lazy" decoding="async">
          <figcaption>Shiori Bao + Bulltap</figcaption>
        </figure>
      </li>
    </ul>
  </div>
</section>
<section aria-labelledby="location-title" class="location" id="ubicacion" tabindex="-1">
<div class="wrap location-inner" data-reveal="">
<div class="location-head">
<p class="eyebrow"><span></span> UBICACIÓN</p>
<h2 id="location-title">Visítanos en <em>Tapachula.</em></h2>
</div>
<ul class="branch-list">
  <li v-for="branch in branches" :id="branch.id" :key="branch.id" class="branch-card">
    <h3>{{ branch.name }}</h3>
    <p class="branch-address">{{ branch.address }}</p>
    <p class="branch-hours">{{ branch.hours.replace(/ p\. m\./g, '\u00a0p.\u00a0m.') }}</p>
    <div class="branch-actions">
      <a class="button outline" :href="branchDirections(branch.mapSearch)" :aria-label="'Cómo llegar a ' + branch.name">Cómo llegar</a>
      <button class="button outline" type="button" :aria-expanded="Boolean(mapsShown[branch.id])"
        :aria-controls="'map-' + branch.id" :aria-label="(mapsShown[branch.id] ? 'Ocultar' : 'Mostrar') + ' el mapa de ' + branch.name"
        @click="mapsShown[branch.id] = !mapsShown[branch.id]">{{ mapsShown[branch.id] ? 'Ocultar mapa' : 'Mostrar mapa' }}</button>
    </div>
    <div :id="'map-' + branch.id" v-show="mapsShown[branch.id]">
      <iframe v-if="mapsShown[branch.id]" class="branch-map" allowfullscreen height="300" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" :src="mapSrc(branch.mapSearch)" :title="'Mapa de Dumplings Tap, sucursal ' + branch.name" width="640"></iframe>
    </div>
  </li>
</ul>
</div>
</section>
<div class="rail" aria-hidden="true"></div>
<section aria-labelledby="order-title" class="order" id="pedidos" tabindex="-1">
<div class="wrap order-inner" data-reveal="">
<div>
<p class="eyebrow"><span></span> PEDIDOS</p>
<h2 id="order-title">¿Qué se te antoja?</h2>
<p>Elige tus platillos y pide para recoger en sucursal o recibir a domicilio. Confirma tu pedido por WhatsApp.</p>
</div>
<a class="button light" href="menu.html">Ver la carta</a>
</div>
</section>
</main>
<footer :inert="open || undefined">
<div class="rail" aria-hidden="true"></div>
<div class="wrap footer-grid">
<div class="footer-brand">
<a aria-label="Dumplings Tap, volver al inicio" class="brand" href="#inicio">
<img alt="" class="brand-mark" height="100" loading="lazy" src="/assets/logo-sello.svg" width="100"/>
<span class="brand-name"><span>Dumplings</span><span>Tap</span></span>
</a>
<p>Tapachula · Martes a domingo</p>
</div>
<nav class="footer-col" aria-label="Pie de página">
<h2 class="footer-title">Recorrido</h2>
<a href="menu.html">Menú</a>
<a href="#cocina">La cocina</a>
<a href="#ubicacion">Ubicación</a>
<a href="#pedidos">Pedidos</a>
</nav>
<div class="footer-col">
<h2 class="footer-title">Contacto</h2>
<a href="https://wa.me/529624815616">WhatsApp</a>
<a href="https://www.instagram.com/dumplingstap/">Instagram</a>
<a href="https://www.facebook.com/share/19exGJeJSJ/">Facebook</a>
</div>
</div>
<nav class="wrap legal-links" aria-label="Información legal">
  <a href="/aviso-legal.html">Aviso legal</a>
  <a href="/privacidad.html">Privacidad y cookies</a>
</nav>
</footer>

</template>
