import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// GitHub Pages project site: served from /stanislav-eliseev-portfolio-v2/ in production.
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/stanislav-eliseev-portfolio-v2/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // The repository root is the GitHub Pages site, so the build is committed there.
    outDir: '..',
    emptyOutDir: false,
  },
}))
