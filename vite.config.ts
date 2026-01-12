import { defineConfig } from 'vite';

export default defineConfig({
  // Base path must match your GitHub repository name
  base: '/myapp2/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  },
  server: {
    port: 3000
  }
});