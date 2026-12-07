<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { orderItemName, type Dish } from './catalog'

// The row only reads the order (quantity per variant, by item name) and asks the page to change it;
// all order rules stay in useOrder.
const props = defineProps<{ dish: Dish; quantities: ReadonlyMap<string, number> }>()
const emit = defineEmits<{ change: [name: string, delta: 1 | -1] }>()
const uid = useId()
const selected = ref(0)
const option = computed(() => props.dish.options[selected.value])
const itemName = computed(() => orderItemName(props.dish, option.value))
const quantity = computed(() => props.quantities.get(itemName.value) ?? 0)
// Two to four options read better as chips (one tap, every price visible); anything else keeps the <select>.
const chips = computed(() => props.dish.options.length > 1 && props.dish.options.length <= 4)
const addButton = ref<HTMLButtonElement>()
const plusButton = ref<HTMLButtonElement>()

async function add() {
  emit('change', itemName.value, 1)
  await nextTick()
  plusButton.value?.focus()
}

async function remove() {
  const lastOne = quantity.value === 1
  emit('change', itemName.value, -1)
  if (!lastOne) return
  await nextTick()
  addButton.value?.focus()
}
</script>

<template>
  <li class="dish">
    <div class="dish-main">
      <img v-if="dish.image" :src="dish.image" width="72" height="72" alt="" loading="lazy" decoding="async">
      <div>
        <h3>{{ dish.name }}</h3>
        <p v-if="dish.description">{{ dish.description }}</p>
      </div>
    </div>
    <strong class="dish-price">${{ option?.price ?? dish.price }}</strong>
    <div v-if="chips" class="dish-chips" :class="{ 'dish-chips--4': dish.options.length === 4 }"
      role="radiogroup" :aria-label="'Opción de ' + dish.name">
      <label v-for="(variant, index) in dish.options" :key="variant.label" class="dish-chip">
        <input v-model="selected" class="dish-chip-input" type="radio" :name="'opcion-' + uid" :value="index">
        <span class="dish-chip-label">{{ variant.label }}</span>
        <span class="dish-chip-price">${{ variant.price }}</span>
      </label>
    </div>
    <div v-else-if="dish.options.length" class="dish-variant">
      <select v-model="selected" :aria-label="'Opción de ' + dish.name">
        <option v-for="(variant, index) in dish.options" :key="variant.label" :value="index">
          {{ variant.label }} · ${{ variant.price }}
        </option>
      </select>
    </div>
    <div class="dish-action">
      <button v-if="!quantity" ref="addButton" class="add-dish" type="button" :aria-label="'Agregar ' + itemName" @click="add">
        + Agregar
      </button>
      <div v-else class="dish-qty" role="group" :aria-label="itemName + ': ' + quantity + ' en tu pedido'">
        <button type="button" :aria-label="'Quitar uno de ' + itemName" @click="remove">−</button>
        <span class="dish-qty-value">{{ quantity }}</span>
        <button ref="plusButton" type="button" :aria-label="'Agregar uno de ' + itemName" @click="add">+</button>
      </div>
    </div>
  </li>
</template>
