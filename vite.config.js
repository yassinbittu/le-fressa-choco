import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwind()],
  build: { chunkSizeWarningLimit: 1500, rollupOptions: { output: { manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : /node_modules\/(gsap|framer-motion|motion-)/.test(id) ? 'motion' : undefined) } } },
})
