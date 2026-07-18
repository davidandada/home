// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import vercel from '@astrojs/vercel';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  fonts: [
    {
      provider: fontProviders.google(),
      "name": "Cause",
      "cssVariable": "--font-cause",
    }
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});