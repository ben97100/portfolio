import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { copyFileSync } from 'fs'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

/**
 * Sécurité du site statique (GitHub Pages ne permet pas d'envoyer des en-têtes HTTP) :
 * on injecte une Content-Security-Policy en <meta> au build uniquement (le serveur de dev
 * de Vite a besoin de scripts inline). Seuls nos scripts, Google Fonts et l'API sont autorisés.
 */
function securite(apiUrl) {
  let apiOrigin = ''
  try {
    apiOrigin = apiUrl ? new URL(apiUrl).origin : ''
  } catch {
    apiOrigin = ''
  }
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src 'self' ${apiOrigin}`.trim(),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    // Pas de upgrade-insecure-requests : sur kazops.me (HTTP tant que GitHub n'a pas émis le
    // certificat), il forçait le HTTPS et bloquait tous les fichiers du site. Toutes les ressources
    // sont déjà servies par le site lui-même ou par l'API en HTTPS.
  ].join('; ')

  return {
    name: 'securite-portfolio',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`,
      )
    },
    // GitHub Pages ne connaît pas les routes React : sa page 404 renvoie l'application,
    // qui affiche alors la bonne page (ex. un lien direct vers /project/sentinel-x).
    closeBundle() {
      copyFileSync(resolve(__dirname, 'dist/index.html'), resolve(__dirname, 'dist/404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_')
  return {
    plugins: [react(), securite(process.env.VITE_API_URL || env.VITE_API_URL)],
    // '/' pour le dépôt Epitech, '/portfolio/' pour ben97100.github.io/portfolio (voir le workflow de déploiement).
    base: process.env.VITE_BASE || '/',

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
          },
        },
      },
    },

    server: {
      open: true,
      port: 5173,
      // Autorise l'import de backend/data/projects.json (copie de secours si l'API ne répond pas).
      fs: { allow: [__dirname, resolve(__dirname, '../backend/data')] },
    },

    preview: {
      port: 4173,
    },

    appType: 'spa',
  }
})
