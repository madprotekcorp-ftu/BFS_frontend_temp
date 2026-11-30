import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'

// `vite build --mode pages` builds the GitHub Pages preview, served from
// https://madprotekcorp-ftu.github.io/BFS_frontend_temp/.
const PAGES_BASE = '/BFS_frontend_temp/'

/** Pages preview only: keep it out of search results and let deep links load the app. */
function githubPages(): Plugin {
  return {
    name: 'github-pages',
    apply: 'build',
    transformIndexHtml: (html) => html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />'),
    // GitHub Pages serves 404.html for unknown paths, so /about etc. still boot the app.
    closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html'),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // VITE_DEV_API_PROXY can be set in the shell or in .env.development.local.
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const apiTarget = env.VITE_DEV_API_PROXY || 'http://127.0.0.1:8000'

  return {
    base: mode === 'pages' ? PAGES_BASE : '/',
    plugins: [react(), tailwindcss(), ...(mode === 'pages' ? [githubPages()] : [])],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      port: 5173,
      // In development, /api is proxied to the Django server so session cookies and CSRF work
      // on the same origin (localhost:5173). Always call relative /api/... URLs from the browser.
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  }
})
