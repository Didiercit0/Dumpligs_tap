<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import MenuCatalog from '../features/menu/MenuCatalog.vue'
import OrderSummary from '../features/menu/OrderSummary.vue'
import SteamerBook from '../features/menu/SteamerBook.vue'
import { useOrder } from '../features/menu/useOrder'
import { sections } from '../features/menu/catalog'
import { sceneSeen } from '../features/menu/sceneState'

const { lines, count, total, feedback, change, checkoutUrl, instructions, pickupBranchId, fulfillment, deliveryAddress } = useOrder()
// The steamer scene only plays on the first ordinary entry of a session: a valid category/order
// hash, or a scene already played or skipped in this tab, opens the menu directly.
const hashId = location.hash.slice(1)
const validHash = hashId === 'pedido' || sections.some(section => section.id === hashId)
const opened = ref(validHash || sceneSeen())
const steamer = ref<InstanceType<typeof SteamerBook>>()
const catalog = ref<InstanceType<typeof MenuCatalog>>()
const infoMenu = ref<HTMLDetailsElement>()
const infoTrigger = ref<HTMLElement>()

function closeInfoMenu() {
  if (!infoMenu.value?.open) return
  infoMenu.value.open = false
  infoTrigger.value?.focus()
}

async function reveal() {
  await nextTick()
  catalog.value?.reveal()
}

async function openOrder(event: MouseEvent) {
  if (infoMenu.value) infoMenu.value.open = false
  if (opened.value || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  opened.value = true
  await nextTick()
  location.hash = 'pedido'
}

onMounted(() => {
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
})
</script>

<template>
  <a class="skip" href="#carta">Saltar a la carta</a>
  <header class="site-header">
    <div class="wrap nav">
      <a aria-label="Dumplings Tap, inicio" class="brand" href="./">
        <img alt="" class="brand-mark" height="112" src="/assets/logo-sello.svg" width="112">
        <span class="brand-name"><span>Dumplings</span><span>Tap</span></span>
      </a>
      <div class="menu-header-actions">
      <a class="button header-order" href="#pedido" @click="openOrder">Mi pedido <b>{{ count }}</b></a>
        <details ref="infoMenu" class="menu-info" @keydown.esc="closeInfoMenu">
          <summary ref="infoTrigger"><span class="menu-info-icon" aria-hidden="true"></span><span class="menu-info-label">Información</span></summary>
          <nav aria-label="Información de Dumplings Tap">
            <a href="./">Volver al inicio</a>
            <a href="./#ubicacion">Dónde encontrarnos</a>
            <a href="/aviso-legal.html">Aviso legal</a>
            <a href="/privacidad.html">Privacidad y cookies</a>
          </nav>
        </details>
      </div>
    </div>
  </header>
  <main id="carta" class="menu-main">
    <div class="wrap">
      <SteamerBook ref="steamer" v-model="opened" @reveal="reveal">
        <MenuCatalog ref="catalog" :lines="lines" @change="change" />
        <OrderSummary
          v-model:instructions="instructions"
          v-model:pickup-branch="pickupBranchId"
          v-model:fulfillment="fulfillment"
          v-model:delivery-address="deliveryAddress"
          :lines="lines"
          :count="count"
          :total="total"
          :feedback="feedback"
          :checkout-url="checkoutUrl"
          @change="change"
          @empty-focus="steamer?.focusCover()"
        />
      </SteamerBook>
    </div>
  </main>
</template>
