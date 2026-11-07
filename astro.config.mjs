import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: remplacer par le domaine réel avant la mise en ligne.
  // Cette valeur alimente le sitemap, les URL canoniques et les balises Open Graph.
  site: 'https://exemple-agence.fr',
  prefetch: true,
  integrations: [sitemap()],
  experimental: {
    clientPrerender: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
