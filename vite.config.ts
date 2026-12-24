import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    rollupOptions: {
      input: ['index.html', 'login.html', 'register.html'],
    },
  },
  test: {
    environment: 'jsdom',
  },
})
