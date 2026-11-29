/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

import pkg from './package.json' with { type: 'json' };

// Published on its own (GitHub Pages of this repository, .github/workflows/pages.yml), which sets BASE_PATH:
// /henoch-streiter/ for the app, /henoch-streiter/vorschau/ for the preview. Locally it is served from the root.
const base = process.env.BASE_PATH ?? '/';
// The preview (PREVIEW=1): own name and database, so testing never touches real entries.
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __PREVIEW__: JSON.stringify(preview),
  },
  base,
  plugins: [
    react(),
    preview && {
      name: 'preview-title',
      transformIndexHtml: (html: string) =>
        html
          .replace('<meta name="apple-mobile-web-app-title" content="Streiter" />', '<meta name="apple-mobile-web-app-title" content="Streiter V" />')
          .replace('<title>Henoch Streiter</title>', '<title>Henoch Streiter Vorschau</title>'),
    },
    VitePWA({
      // A new version waits until the user chooses to update – never a reload in the middle of a set.
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-64.png'],
      manifest: {
        id: base,
        name: preview ? 'Henoch Streiter Vorschau' : 'Henoch Streiter',
        short_name: preview ? 'Streiter V' : 'Streiter',
        description: 'Krafttraining zu Henoch',
        lang: 'de',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F6F4EF',
        theme_color: '#2E4057',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: `${base}index.html`,
        // The preview under <base>vorschau/ has a service worker of its own; the app's must not answer for it.
        navigateFallbackDenylist: preview ? [] : [new RegExp(`^${base}vorschau/`)],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
