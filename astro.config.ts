import shiori from 'astro-theme-shiori/integration'
import { defineConfig } from 'astro/config'

// Most of the Astro config — site URL, i18n, UnoCSS, MDX, sitemap, Pagefind,
// content collections, and route injection — comes from the shiori()
// integration reading `shiori.config.yaml`. To configure your site, edit
// `shiori.config.yaml` rather than this file.

export default defineConfig({
  integrations: [shiori()],
})
