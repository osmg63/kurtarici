import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_BASE_PATH } = loadEnv(mode, cwd())

  return {
    base: VITE_BASE_PATH || '/',
    plugins: [react()],
    build: {
      rollupOptions: {
        input: ['index.html', '404.html'],
      },
    },
  }
})
