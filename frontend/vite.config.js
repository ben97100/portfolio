
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Alias pour imports plus propres
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@components': resolve(__dirname, './src/components'),
      '@hooks': resolve(__dirname, './src/hooks'),
      '@data': resolve(__dirname, './src/data'),
      '@context': resolve(__dirname, './src/context'),
      '@assets': resolve(__dirname, './src/assets'),
    },
  },
  
  // Optimisations build
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'leaflet-vendor': ['leaflet', 'react-leaflet'],
        },
      },
    },
  },
  
  // Optimisation dev
  server: {
    open: true,
    port: 5173,
    // SPA fallback - redirige toutes les routes vers index.html
    historyApiFallback: true,
  },
  
  // Configuration preview (npm run preview)
  preview: {
    port: 4173,
  },
  
  // Ajouter le fichier _redirects pour Netlify/Vercel
  appType: 'spa',
})

