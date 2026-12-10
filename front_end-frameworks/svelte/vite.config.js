import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  plugins: [svelte(), tailwindcss()],
})
