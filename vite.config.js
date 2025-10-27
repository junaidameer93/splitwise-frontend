import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy all /api requests to backend server
      '/api': {
        target: 'http://localhost:6000', // your backend server
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
