import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/work-items': 'http://localhost:8000',
      '/projects': 'http://localhost:8000',
      '/contractors': 'http://localhost:8000',
      '/reports': 'http://localhost:8000',
    }
  }
})
