import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the site works from a subfolder
  // (GitHub Pages: user.github.io/repo-name/) as well as from a domain root.
  base: './',
  plugins: [react()],
})
