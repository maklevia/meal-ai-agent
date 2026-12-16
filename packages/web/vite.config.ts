import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))
// Vite loads .env files from its root (packages/web) by default — point it at the
// monorepo root so the root .env is read. Only `VITE_`-prefixed vars are exposed
// to client code via import.meta.env (envPrefix default), so secrets stay server-side.
const rootDir = fileURLToPath(new URL('../..', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  envDir: rootDir,
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // 'src/...' imports → <pkg>/src/... — use the built-in alias (not a custom
      // resolveId returning an extensionless path): the standard resolver probes
      // .ts/.tsx/... extensions, rolldown-vite does not for plugin-returned ids.
      src: srcDir,
    },
  },
  server: {
    port: 5173,
    // Proxy API calls to the independent backend during development.
    // Frontend code just fetches `/api/...` — no cross-origin issues in dev.
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        cookiePathRewrite: { '/auth': '/api/auth' },
      },
    },
  },
})
