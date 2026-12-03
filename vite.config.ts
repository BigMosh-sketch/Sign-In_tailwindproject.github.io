import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/YOUR-REPO-NAME/', // Replace with your exact GitHub repository name
  plugins: [tailwindcss()],
})
