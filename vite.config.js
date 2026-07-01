import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import legacy from '@vitejs/plugin-legacy'

// Tailwind v3's Preflight base reset still emits a handful of :where()
// selectors (abbr, input[type=button/reset/submit], [hidden]). Chrome 50
// doesn't support :where() — the whole rule is dropped, not just ignored.
const chrome50WhereFix = () => ({
  name: 'chrome50-where-fix',
  enforce: 'post',
  generateBundle(_, bundle) {
    for (const key in bundle) {
      const file = bundle[key]
      if (file.type !== 'asset' || !key.endsWith('.css')) continue
      let src = typeof file.source === 'string'
        ? file.source
        : Buffer.from(file.source).toString('utf-8')
      if (src.includes(':where(')) {
        src = src.replace(/:where\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '$1')
        file.source = src
      }
    }
  },
})

export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: ['chrome >= 50'],
      modernPolyfills: true,
      renderLegacyChunks: true,
    }),
    chrome50WhereFix(),
  ],
  build: {
    minify: 'terser',
    outDir: 'dist',
  },
})
