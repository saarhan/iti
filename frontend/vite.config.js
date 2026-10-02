import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
  plugins: [
    laravel({
      input: ['src/main.jsx'],
      publicDirectory: '../public',
      buildDirectory: 'build',
      hotFile: '../public/hot',
      refresh: ['../resources/views/**'],
    }),
    react(),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    cors: true,
    hmr: {
      host: '127.0.0.1',
    },
  },
});
