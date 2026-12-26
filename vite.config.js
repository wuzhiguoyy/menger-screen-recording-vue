import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://mengpc.com').replace(/\/+$/, '')
  const basePath = new URL(siteUrl).pathname.replace(/\/+$/, '') + '/'
  return {
    base: basePath,
    plugins: [vue()],
    ssgOptions: {
      formatting: 'minify',
      includedRoutes: (paths) => paths.filter((p) => !p.includes(':') && p !== '/404'),
    },
  }
})
