<script setup lang="ts">
import { sections } from '../features/menu/catalog'

const featured = [
  { section: 'dumplings', product: 'Dumplings mixtos · 12 piezas', image: 'portada-dumplings', width: 1080, height: 800, compact: 720, sizes: '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 112px), min(53vw, 700px)', detail: '12 piezas al vapor' },
  { section: 'ramen', product: 'Ramen mixto', image: 'ramen-mixto', width: 720, height: 540, compact: 480, sizes: '(max-width: 639px) calc(100vw - 40px), min(42vw, 520px)', detail: 'Ramen convencional' },
  { section: 'paquetes', product: 'Fideos con dumplings', image: 'fideos-mesa', width: 1080, height: 810, compact: 720, sizes: '(max-width: 639px) calc(100vw - 40px), min(42vw, 520px)', detail: 'Elige entre 4, 6, 8 o 10 piezas' },
].flatMap(item => {
  const category = sections.find(section => section.id === item.section)
  const dish = category?.dishes.find(dish => dish.product === item.product)
  const original = '/assets/platillos/' + item.image + '.webp'
  const compact = '/assets/platillos/' + item.image + '-' + item.compact + '.webp'
  return category && dish ? [{
    ...item,
    dish,
    category: category.title,
    src: original,
    srcset: `${compact} ${item.compact}w, ${original} ${item.width}w`,
  }] : []
})
</script>

<template>
  <section id="carta" class="featured" aria-labelledby="featured-title">
    <div class="wrap">
      <header class="featured-heading">
        <h2 id="featured-title">De la <em>carta.</em></h2>
        <a class="button outline" href="/menu.html">Ver el menú completo</a>
      </header>
      <ul class="featured-list">
        <li v-for="item in featured" :key="item.product">
          <a class="featured-dish" :href="'/menu.html#' + item.section">
            <span class="featured-photo">
              <img :src="item.src" :srcset="item.srcset" :sizes="item.sizes"
                :width="item.width" :height="item.height" alt="" loading="lazy" decoding="async">
              <span class="featured-category">{{ item.category }}</span>
            </span>
            <div class="featured-caption">
              <h3>{{ item.dish.name }}</h3>
              <strong><small v-if="item.section === 'paquetes'">Desde </small>${{ item.dish.price }}</strong>
            </div>
            <span class="featured-detail">{{ item.detail }}</span>
            <span class="featured-go">Ver en la carta
              <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" /></svg>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
