export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  buildModules: ['@nuxtjs/pwa'],
  devtools: { enabled: false },
  ssr: true,
  nitro: {
    preset: 'netlify'
  },
  app: {
    head: {
      title: 'App Store Price Explorer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Compare les prix des applications App Store dans tous les pays du monde' }
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap'
        }
      ]
    }
  },
  css: ['~/assets/main.css'],
  pwa: {
    manifest: {
      name: 'App Store Price Explorer',
      short_name: 'ASPE',
      description: 'Compare les prix des applications App Store dans tous les pays du monde',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      display: 'standalone',
      orientation: 'portrait-primary',
      share_target: {
        action: "/",
        method: "GET",
        params: {
          url: "url"
        }
      },
      icons: [
        {
          src: '/icons/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    }
  }
})
