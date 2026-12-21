import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { copyFileSync, readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

/**
 * Sécurité du site statique (GitHub Pages ne permet pas d'envoyer des en-têtes HTTP) :
 * on injecte une Content-Security-Policy en <meta> au build uniquement (le serveur de dev
 * de Vite a besoin de scripts inline). Seuls nos scripts, Google Fonts et l'API sont autorisés.
 */
function securite(apiUrl?: string): Plugin {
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
    'upgrade-insecure-requests',
  ].join('; ')

  return {
    name: 'securite-portfolio',
    apply: 'build',
    transformIndexHtml(html: string) {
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

const SITE = 'https://ben97100.github.io/portfolio'

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Flux RSS des rapports techniques, généré au build depuis backend/data/posts.json. */
function fluxRss(): Plugin {
  return {
    name: 'flux-rss-rapports',
    apply: 'build',
    closeBundle() {
      const posts = JSON.parse(readFileSync(resolve(__dirname, '../backend/data/posts.json'), 'utf8')) as {
        id: string; date: string; fr: { title: string; summary: string }
      }[]
      const items = [...posts]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((p) => `    <item>
      <title>${echapper(p.fr.title)}</title>
      <link>${SITE}/rapport/${p.id}</link>
      <guid isPermaLink="true">${SITE}/rapport/${p.id}</guid>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${echapper(p.fr.summary)}</description>
    </item>`)
        .join('\n')
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Benoît Maillot · Rapports techniques</title>
    <link>${SITE}/</link>
    <atom:link href="${SITE}/rapports.xml" rel="self" type="application/rss+xml" />
    <description>Synthèses techniques en cybersécurité et développement, sans spoiler.</description>
    <language>fr</language>
${items}
  </channel>
</rss>
`
      writeFileSync(resolve(__dirname, 'dist/rapports.xml'), xml)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'VITE_')
  return {
    plugins: [react(), securite(process.env.VITE_API_URL || env.VITE_API_URL), fluxRss()],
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
      cssMinify: true,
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
