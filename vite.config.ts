import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/', // Replace with your exact GitHub repository name
  plugins: [tailwindcss()],
})
