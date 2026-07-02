import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In dev, proxy API + uploaded files to the PHP server.
    // Run it with:  php -S localhost:8010 -t "."   (from the project root)
    proxy: {
      '/api': { target: 'http://localhost:8010', changeOrigin: true },
      '/uploads': { target: 'http://localhost:8010', changeOrigin: true },
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (/[\\/](three|@react-three)[\\/]/.test(id)) return 'vendor-three';
          if (/[\\/](framer-motion|gsap|motion-dom|motion-utils)[\\/]/.test(id)) return 'vendor-motion';
          if (/[\\/]swiper[\\/]/.test(id)) return 'vendor-swiper';
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id))
            return 'vendor-react';
        },
      },
    },
  },
});
