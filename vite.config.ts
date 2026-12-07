import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { siteSeo } from './build/site-seo.ts'

export default defineConfig({
  appType: 'mpa',
  plugins: [vue(), siteSeo()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        menu: resolve(import.meta.dirname, 'menu.html'),
        privacy: resolve(import.meta.dirname, 'privacidad.html'),
        legal: resolve(import.meta.dirname, 'aviso-legal.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
