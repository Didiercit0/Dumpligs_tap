import { computed, reactive, ref, watch } from 'vue'
import { branches } from '../../data/branches'
import { findPrice } from './catalog'

const storageKey = 'dumplings-tap-order-v1'
const instructionsKey = storageKey + '-instructions'
const pickupKey = storageKey + '-pickup'
const fulfillmentKey = storageKey + '-fulfillment'
export const orderInstructionsLimit = 300
export const deliveryAddressLimit = 250
export type Fulfillment = 'pickup' | 'delivery'

export function useOrder() {
  const cart = reactive(new Map<string, number>())
  const feedback = ref('')
  const instructions = ref('')
  const pickupBranchId = ref('')
  const fulfillment = ref<Fulfillment>('pickup')
  const deliveryAddress = ref('')
  try {
    const saved: [string, number][] = JSON.parse(sessionStorage.getItem(storageKey) || '[]')
    for (const [name, quantity] of saved) {
      if (findPrice(name) !== undefined && Number.isSafeInteger(quantity) && quantity > 0) {
        cart.set(name, quantity)
      }
    }
    if (cart.size) {
      instructions.value = (sessionStorage.getItem(instructionsKey) ?? '').slice(0, orderInstructionsLimit)
      const savedBranch = sessionStorage.getItem(pickupKey)
      pickupBranchId.value = branches.find(branch => branch.id === savedBranch)?.id ?? ''
      if (sessionStorage.getItem(fulfillmentKey) === 'delivery') fulfillment.value = 'delivery'
    }
  } catch {
    // The order still works when storage is unavailable.
  }

  watch(instructions, value => {
    try {
      if (value.trim()) sessionStorage.setItem(instructionsKey, value)
      else sessionStorage.removeItem(instructionsKey)
    } catch {
      // Keep the instructions in memory when storage is unavailable.
    }
  }, { flush: 'sync' })

  watch(pickupBranchId, id => {
    try {
      if (id) sessionStorage.setItem(pickupKey, id)
      else sessionStorage.removeItem(pickupKey)
    } catch {
      // Continue with the current selection when storage is unavailable.
    }
  }, { flush: 'sync' })

  watch(fulfillment, mode => {
    try {
      if (mode === 'delivery') sessionStorage.setItem(fulfillmentKey, mode)
      else sessionStorage.removeItem(fulfillmentKey)
    } catch {
      // Continue with the current selection when storage is unavailable.
    }
  }, { flush: 'sync' })

  const lines = computed(() => Array.from(cart, ([name, quantity]) => ({
    name,
    quantity,
    subtotal: (findPrice(name) ?? 0) * quantity,
  })))
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
  const total = computed(() => lines.value.reduce((sum, line) => sum + line.subtotal, 0))

  function change(name: string, delta: 1 | -1) {
    if (findPrice(name) === undefined) return
    const quantity = (cart.get(name) ?? 0) + delta
    if (quantity < 0) return
    if (quantity > 0) cart.set(name, quantity)
    else {
      cart.delete(name)
      if (!cart.size) {
        instructions.value = ''
        pickupBranchId.value = ''
        fulfillment.value = 'pickup'
        deliveryAddress.value = ''
      }
    }

    try { sessionStorage.setItem(storageKey, JSON.stringify([...cart])) } catch {
      // Keep the in-memory order when storage is unavailable.
    }
    feedback.value = quantity ? name + ' × ' + quantity : name + ' eliminado.'
  }

  const checkoutUrl = computed(() => {
    const delivery = fulfillment.value === 'delivery'
    const address = deliveryAddress.value.trim()
    const branch = branches.find(branch => branch.id === pickupBranchId.value)
    if (!count.value || (delivery ? !address : !branch)) return undefined
    const items = lines.value.map(line => line.quantity + ' × ' + line.name + ' · $' + line.subtotal)
    const totalLabel = delivery ? 'Subtotal de platillos' : 'Total'
    const message = ['Hola, Dumplings Tap. Quisiera pedir:', ...items, '', totalLabel + ': $' + total.value + ' MXN']
    if (lines.value.some(line => line.name.startsWith('Promo de '))) {
      message.push('Promociones válidas de martes a viernes.')
    }
    if (delivery) message.push('', 'Entrega a domicilio', 'Dirección: ' + address, 'Envío por cotizar')
    else if (branch) message.push('', 'Recoger en sucursal: ' + branch.name, branch.address)
    const note = instructions.value.trim()
    if (note) message.push('', 'Indicaciones para el pedido: ' + note)
    message.push(delivery
      ? '¿Me pueden cotizar el envío a esta dirección?'
      : '¿Me confirman la disponibilidad?')
    return 'https://wa.me/529624815616?text=' + encodeURIComponent(message.join('\n'))
  })

  return { lines, count, total, feedback, change, checkoutUrl, instructions, pickupBranchId, fulfillment, deliveryAddress }
}
