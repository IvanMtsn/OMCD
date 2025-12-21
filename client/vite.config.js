import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import manifest from './manifest.js';

export default defineConfig({
  server: {
    port: 8080,
    proxy: {
      '/test': 'http://localhost:3000/',
    },
  },
  plugins: [
    vue({
      template: { transformAssetUrls },
    }),

    VitePWA({
      manifest,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,svg,png,jpg,mp3,wav,ttf,otf}'],
      },
    }),

    quasar({
      sassVariables: '/src/quasar-variables.sass',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
