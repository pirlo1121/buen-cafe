// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://pirlo1121.github.io',
  base: '/buen-cafe',
  vite: {
    plugins: [tailwindcss()]
  }
});