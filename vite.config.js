import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use the classic JSX runtime deliberately: React is imported explicitly
// in the application entry and components, avoiding an undefined React
// identifier in browsers/build environments that do not use the automatic runtime.
export default defineConfig({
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
