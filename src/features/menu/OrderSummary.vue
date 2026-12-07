<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { deliveryAddressLimit, orderInstructionsLimit, type Fulfillment } from './useOrder'
import { branches } from '../../data/branches'

const instructions = defineModel<string>('instructions', { required: true })
const pickupBranch = defineModel<string>('pickupBranch', { required: true })
const fulfillment = defineModel<Fulfillment>('fulfillment', { required: true })
const deliveryAddress = defineModel<string>('deliveryAddress', { required: true })

const props = defineProps<{
  lines: { name: string; quantity: number; subtotal: number }[]
  count: number
  total: number
  feedback: string
  checkoutUrl?: string
}>()
const emit = defineEmits<{
  change: [name: string, delta: 1 | -1]
  emptyFocus: []
}>()

const checkout = ref<HTMLButtonElement>()
const browse = ref<HTMLAnchorElement>()
const ticketVisible = ref(false)
let observer: IntersectionObserver | undefined

function remove(name: string, quantity: number, event: MouseEvent) {
  const row = (event.currentTarget as HTMLButtonElement).closest('li')
  const neighbor = row?.nextElementSibling ?? row?.previousElementSibling
  emit('change', name, -1)
  if (quantity === 1) {
    void nextTick(() => {
      if (neighbor) neighbor.querySelector('button')?.focus()
      else if (browse.value?.getClientRects().length) {
        browse.value.focus({ preventScroll: true })
        browse.value.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
      else emit('emptyFocus')
    })
  }
}

function sendOrder() {
  if (fulfillment.value === 'delivery' && !deliveryAddress.value.trim()) {
    flagMissingAddress()
    return
  }
  if (props.checkoutUrl) location.href = props.checkoutUrl
}

// The browser's own `required` validation still decides whether the order can be sent. When it
// blocks the submit we replace its transient bubble with a message that stays next to the control.
const branchMissing = ref(false)
const addressMissing = ref(false)
const addressInput = ref<HTMLTextAreaElement>()

function flagMissingAddress() {
  addressMissing.value = true
  addressInput.value?.focus()
}

function flagMissingField(event: Event) {
  if (event.target === addressInput.value) {
    flagMissingAddress()
    return
  }
  branchMissing.value = true
  const form = event.currentTarget as HTMLFormElement
  form.querySelector<HTMLInputElement>('input[name="pickup-branch"]')?.focus()
}

watch(pickupBranch, branch => {
  if (branch) branchMissing.value = false
})
watch(deliveryAddress, address => {
  if (address.trim()) addressMissing.value = false
})
function clearValidation() {
  branchMissing.value = false
  addressMissing.value = false
}

watch(fulfillment, clearValidation)
watch(() => props.count, count => {
  if (!count) clearValidation()
})

// Preview of the exact WhatsApp message: read back from the link useOrder already builds, so there is
// a single implementation of the message (searchParams decodes the same text that will be sent).
const previewText = computed(() => {
  if (!props.checkoutUrl) return ''
  try {
    return new URL(props.checkoutUrl).searchParams.get('text') ?? ''
  } catch {
    return ''
  }
})

onMounted(() => {
  if (!checkout.value || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(entries => {
    ticketVisible.value = entries.some(entry => entry.isIntersecting)
  })
  observer.observe(checkout.value)
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section id="pedido" class="ticket" aria-labelledby="order-title">
    <h2 id="order-title">Mi pedido</h2>
    <p v-if="!count" id="empty">Tu vaporera está vacía. Abre la carta y elige tus platos.</p>
    <a v-if="!count" ref="browse" class="ticket-browse" href="#menu-title">Ver la carta</a>
    <ul id="items">
      <li v-for="line in lines" :key="line.name">
        <div class="ticket-item">
          <strong>{{ line.name }}</strong>
          <span>${{ line.subtotal }} MXN</span>
        </div>
        <span class="qty">
          <button type="button" :aria-label="'Quitar uno de ' + line.name" @click="remove(line.name, line.quantity, $event)">−</button>
          <span class="qty-value">{{ line.quantity }}</span>
          <button type="button" :aria-label="'Agregar uno de ' + line.name" @click="emit('change', line.name, 1)">+</button>
        </span>
      </li>
    </ul>
    <form @submit.prevent="sendOrder" @invalid.capture.prevent="flagMissingField">
      <fieldset v-if="count" class="ticket-options">
        <legend>¿Cómo quieres recibir tu pedido?</legend>
        <div class="order-options">
          <label class="order-option">
            <input v-model="fulfillment" type="radio" name="fulfillment" value="pickup">
            <strong>Recoger en sucursal</strong>
          </label>
          <label class="order-option">
            <input v-model="fulfillment" type="radio" name="fulfillment" value="delivery">
            <strong>Entrega a domicilio</strong>
          </label>
        </div>
      </fieldset>
      <fieldset v-if="count && fulfillment === 'pickup'" class="ticket-options" :data-invalid="branchMissing || undefined">
        <legend>Sucursal para recoger</legend>
        <!-- Right under the group title: it is in view whenever the first option is focused. -->
        <p v-if="branchMissing" id="pickup-error" class="ticket-error" role="alert">
          <span class="ticket-error-icon" aria-hidden="true">!</span>
          <span>Elige la sucursal donde vas a recoger tu pedido.</span>
        </p>
        <div class="order-options">
          <label v-for="branch in branches" :key="branch.id" class="order-option">
            <input v-model="pickupBranch" type="radio" name="pickup-branch" :value="branch.id" required
              :aria-describedby="branchMissing ? 'pickup-error' : undefined">
            <span>
              <strong>{{ branch.name }}</strong>
              <span class="pickup-address">{{ branch.address }}</span>
              <small>{{ branch.hours.replace(/ p\. m\./g, ' p. m.') }}</small>
            </span>
          </label>
        </div>
      </fieldset>
      <div v-if="count && fulfillment === 'delivery'" class="ticket-instructions">
        <label for="delivery-address">Dirección de entrega</label>
        <textarea
          id="delivery-address"
          ref="addressInput"
          v-model="deliveryAddress"
          :maxlength="deliveryAddressLimit"
          :aria-invalid="addressMissing || undefined"
          :aria-describedby="addressMissing ? 'delivery-error delivery-help' : 'delivery-help'"
          rows="2"
          autocomplete="shipping street-address"
          required
          placeholder="Calle, número y colonia"
        ></textarea>
        <p v-if="addressMissing" id="delivery-error" class="ticket-error" role="alert">
          Escribe la dirección donde quieres recibir tu pedido.
        </p>
        <p id="delivery-help">Usaremos tu dirección para solicitar la cotización del envío.</p>
      </div>
      <div v-if="count" class="ticket-instructions">
        <label for="order-instructions">Indicaciones para tu pedido <span>(opcional)</span></label>
        <textarea
          id="order-instructions"
          v-model="instructions"
          :maxlength="orderInstructionsLimit"
          rows="3"
          placeholder="Ej. Poca salsa de soya o chile aparte"
        ></textarea>
      </div>
      <details v-if="previewText" class="ticket-preview">
        <summary>Ver el mensaje que se enviará</summary>
        <pre>{{ previewText }}</pre>
      </details>
      <div class="ticket-actions">
        <div v-if="count" class="ticket-total">
          <span>{{ fulfillment === 'delivery' ? 'Subtotal de platillos' : 'Total del pedido' }}</span>
          <strong id="order-total">${{ total }} MXN</strong>
          <small v-if="fulfillment === 'delivery'" class="ticket-shipping">Envío por cotizar</small>
        </div>
        <div class="ticket-checkout">
          <button id="checkout" ref="checkout" class="button" type="submit" :disabled="!count">
            Continuar en WhatsApp
          </button>
          <p v-if="count">{{ fulfillment === 'delivery' ? 'El equipo te cotiza el envío por WhatsApp según tu dirección.' : 'Tu mensaje estará listo para revisarlo y enviarlo.' }}</p>
        </div>
      </div>
    </form>
    <p id="feedback" role="status">{{ feedback }}</p>
  </section>
  <a class="order-dock" :hidden="!count || ticketVisible" href="#pedido"
    :aria-label="'Revisar mi pedido: ' + count + (count === 1 ? ' producto' : ' productos') + ', $' + total + ' MXN' + (fulfillment === 'delivery' ? ' de platillos' : '')">
    <span class="order-dock-label">Revisar mi pedido</span>
    <span class="order-dock-meta"><span>{{ count }} {{ count === 1 ? 'producto' : 'productos' }}</span> · <strong>${{ total }} MXN</strong>{{ fulfillment === 'delivery' ? ' de platillos' : '' }}</span>
  </a>
</template>
