import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        impact: fileURLToPath(new URL('./impact/index.html', import.meta.url)),
        observability: fileURLToPath(new URL('./case-studies/enterprise-observability/index.html', import.meta.url)),
        erp: fileURLToPath(new URL('./case-studies/erp-scalability/index.html', import.meta.url)),
        travel: fileURLToPath(new URL('./travel/index.html', import.meta.url)),
      },
    },
  },
})
