import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // TODO: update to your actual domain once deployed
  site: 'https://vawms.dev',
  // Bind to 0.0.0.0 so the dev server is reachable from outside the container
  server: { host: true },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
})
