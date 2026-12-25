export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['@fontsource-variable/inter/wght.css', '~/assets/css/main.css'],
  // Eingebautes SQLite von Node verwenden, kein nativer Zusatz nötig
  content: { experimental: { sqliteConnector: 'native' } },
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'de-CH' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: (process.env.NUXT_APP_BASE_URL ?? '/') + 'favicon.svg' }],
      // Prototyp: nie in Suchmaschinen. Vor einem Livegang entfernen.
      meta: [{ name: 'robots', content: 'noindex, nofollow' }],
    },
  },
  nitro: { prerender: { crawlLinks: true, routes: ['/', '/patientenboard', '/post/kis-ris-pacs-lis-spital'] } },
  telemetry: false,
})
