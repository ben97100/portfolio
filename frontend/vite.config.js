import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // 'base' est crucial pour le déploiement GitHub Pages
  // Si ton dépôt s'appelle "portfolio-react", mets '/portfolio-react/'
  base: '/B-POR-200-RUN-1-1-portfolio-4/', 
  
  plugins: [react()],
  
  server: {
    port: 5174,
    open: true, // Ouvre le navigateur automatiquement au lancement
    host: true, // Permet l'accès via ton réseau local (pratique pour tester sur mobile)
  },

  build: {
    outDir: 'dist',
    sourcemap: false, // Désactive les sourcemaps en prod pour plus de légèreté
    minify: 'terser', // Compression maximale
    rollupOptions: {
      output: {
        // Organise tes fichiers dans le dossier dist
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
});