import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project-site path.
export default defineConfig({
  base: '/mlimani-city-digital-twinn/',
  plugins: [react({ jsxRuntime: 'classic' })],
  build: {
    target: 'es2020',
    sourcemap: true,
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    host: '0.0.0.0'
  }
});
