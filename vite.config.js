import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/praktik-13/', // ⬅️ NAMA REPO KAMU
  plugins: [react()],
})
