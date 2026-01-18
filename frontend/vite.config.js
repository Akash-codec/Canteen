import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      'words-behavioral-laboratory-measured.trycloudflare.com',
      // You can add other allowed hosts here as well
    ]
  }
})
