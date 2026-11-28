import { defineConfig } from 'vite';
import { twilightReact } from '@salla.sa/twilight-theme-engine/vite';
import path from 'path';

export default defineConfig(async () => ({
  plugins: [
    ...(await twilightReact({
      localesDir: './locales',
    })),
  ],
  resolve: {
    alias: [
      {
        find: /^swiper\/css(\/navigation|\/autoplay)?$/,
        replacement: path.resolve(import.meta.dirname, './app/lib/empty-css.ts'),
      },
    ],
    dedupe: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      '@tanstack/react-router',
      '@tanstack/react-query',
      'react-i18next',
      'i18next',
    ],
  },
  environments: {
    ssr: {
      optimizeDeps: {
        include: [
          '@tanstack/react-query',
          '@salla.sa/twilight-theme-engine > react-i18next',
          '@salla.sa/twilight-theme-engine > i18next',
          '@salla.sa/twilight-theme-engine > react-i18next > html-parse-stringify',
          '@salla.sa/twilight-theme-engine > react-i18next > html-parse-stringify > void-elements',
          '@salla.sa/twilight-theme-engine > react-i18next > use-sync-external-store',
        ],
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler', silenceDeprecations: ['import'] } as Record<string, unknown>,
    },
  },
  build: {
    rollupOptions: {
      external: ['@salla.sa/twilight-components', '@salla.sa/twilight-components/dist/*'],
    },
  },
}));
