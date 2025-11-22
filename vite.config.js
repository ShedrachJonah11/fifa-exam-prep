import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on all addresses so localhost works
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  }
})
