import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/projects': 'http://localhost:8000',
      '/contractors': 'http://localhost:8000',
      '/work-items': 'http://localhost:8000',
      '/reports': 'http://localhost:8000',
      '/docs': 'http://localhost:8000',
      '/openapi.json': 'http://localhost:8000',
    }
  }
})
