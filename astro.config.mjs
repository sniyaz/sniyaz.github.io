import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sniyaz.github.io',
  base: '/blog',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
      wrap: false,
    },
  },
});
