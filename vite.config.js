import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import legacy from '@vitejs/plugin-legacy'
import cascadeLayers from '@csstools/postcss-cascade-layers'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    legacy({
      targets: ['chrome >= 50'],
      modernPolyfills: true,
      renderLegacyChunks: true,
    }),
  ],
  build: {
    minify: 'terser',
    outDir: 'dist',
  },
  css: {
    postcss: {
      plugins: [cascadeLayers()],
    },
  },
})
