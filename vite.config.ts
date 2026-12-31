import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5175,
    fs: {
      strict: true,
      allow: [path.resolve(__dirname)],
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
