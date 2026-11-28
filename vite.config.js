import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: '/' is correct for a user site (jdgoat-code.github.io),
// which is served from the root of the domain.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
