// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readableColors } from './src/lib/code-colors';

export default defineConfig({
  site: 'https://btreiner.com',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      defaultColor: 'light-dark()',
      transformers: [readableColors],
    },
  },
  fonts: [
    {
      name: 'Piazzolla',
      cssVariable: '--font-heading',
      provider: fontProviders.local(),
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { weight: 500, style: 'normal', src: ['./src/fonts/piazzolla-500.woff2'] },
          { weight: 700, style: 'normal', src: ['./src/fonts/piazzolla-700.woff2'] },
        ],
      },
    },
    {
      name: 'Alegreya Sans',
      cssVariable: '--font-body',
      provider: fontProviders.local(),
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/fonts/alegreya-sans-400.woff2'] },
          { weight: 400, style: 'italic', src: ['./src/fonts/alegreya-sans-400-italic.woff2'] },
          { weight: 700, style: 'normal', src: ['./src/fonts/alegreya-sans-700.woff2'] },
        ],
      },
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.local(),
      fallbacks: ['monospace'],
      options: {
        variants: [{ weight: 400, style: 'normal', src: ['./src/fonts/jetbrains-mono-400.woff2'] }],
      },
    },
  ],
});
