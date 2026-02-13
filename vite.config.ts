import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      png: { quality: 50 },
      jpeg: { quality: 50 },
      webp: { quality: 50 },
      includePublic: true,
      logStats: true,
    })
  ],
  server: {
    host: "0.0.0.0",   // 👈 MOST IMPORTANT (network access)
    port: 5173,        // frontend port
    strictPort: true,  // port change aagakoodadhu
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
          spline: ['@splinetool/react-spline', '@splinetool/runtime'],
          ui: ['lucide-react', 'clsx', 'tailwind-merge']
        }
      }
    }
  }
})
