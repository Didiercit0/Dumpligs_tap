import data from './catalog.json'

export interface DishOption {
  label: string
  price: number
}

export interface Dish {
  name: string
  product: string
  description: string
  image?: string
  price: number
  options: DishOption[]
}

interface MenuSection {
  id: string
  nav: string
  title: string
  note: string
  image: string
  dishes: Dish[]
}

export const sections: readonly MenuSection[] = data

export function orderItemName(dish: Dish, option?: DishOption) {
  return option ? dish.product + ' · ' + option.label : dish.product
}

const prices = new Map<string, number>()
for (const section of sections) {
  for (const dish of section.dishes) {
    if (!dish.options.length) prices.set(orderItemName(dish), dish.price)
    for (const option of dish.options) prices.set(orderItemName(dish, option), option.price)
  }
}

export function findPrice(name: string) {
  return prices.get(name)
}
