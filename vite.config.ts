import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // Relatívna cesta './' – stránka funguje na GitHub Pages bez ohľadu na názov repozitára
  // (router používa hash históriu, takže index.html je vždy v koreni).
  base: './',
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        // Knižnice v samostatných súboroch – prehliadač ich môže dlhšie cachovať
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia'],
          vuetify: ['vuetify'],
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
