// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig( {

  modules: [
    '@nuxt/eslint',
    'nuxt-icons',
    'reka-ui/nuxt',
    '@pinia/nuxt',
  ],

  plugins: [
    { src: '~/plugins/toast.js', mode: 'client' },
    { src: '~/plugins/static.ts' },
  ],
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Cellframe Auction',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Cellframe Auction - decentralized platform for connecting projects to quantum-resistant Cellframe network through slot auctions' },
        { name: 'keywords', content: 'cellframe, auction, blockchain, quantum-resistant, CELL token, parachain, slots, decentralized' },
        { name: 'author', content: 'Cellframe Network' },
        { property: 'og:title', content: 'Cellframe Auction' },
        { property: 'og:description', content: 'Decentralized platform for connecting projects to quantum-resistant Cellframe network through slot auctions' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/favicon.ico' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Cellframe Auction' },
        { name: 'twitter:description', content: 'Decentralized platform for connecting projects to quantum-resistant Cellframe network through slot auctions' },
        { name: 'twitter:image', content: '/favicon.ico' },
        { name: 'theme-color', content: '#B3A3FF' },
        { name: 'msapplication-TileColor', content: '#B3A3FF' },
        { name: 'mobile-web-app-capable', content: 'yes' },
      ],
      script: [],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://auction.cellframe.net' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Rubik:wght@300;400;500;600;700&display=swap' },
        { rel: 'dns-prefetch', href: 'https://api.cellframe.net' },
      ],
      style: [],
      noscript: [
        { innerHTML: 'This website requires JavaScript to run properly. Please enable JavaScript in your browser.' },
      ],
    },
  },

  css: [ '~/assets/styles/main.scss' ],
  runtimeConfig: {
    public: {
      NUXT_PUBLIC_ENV: process.env.NUXT_PUBLIC_ENV,
      NUXT_PUBLIC_WALLET_ENGINE_URL: process.env.NUXT_PUBLIC_WALLET_ENGINE_URL,
      NUXT_PUBLIC_API_URL: process.env.NUXT_PUBLIC_API_URL,
      NUXT_PUBLIC_BASE_URL: process.env.NUXT_PUBLIC_BASE_URL,
    },
  },
  build: {
    transpile: [ 'vue-toastification' ],
  },
  compatibilityDate: '2025-05-15',

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
          @use "~/assets/styles/styles.scss" as *;
          @use "~/assets/styles/modules/colors.scss" as *;
          @use "~/assets/styles/modules/mixins.scss" as *;
          `,
        },
      },
    },
    build: {
      sourcemap: false,
      minify: 'esbuild',
    },
  },

  typescript: {
    typeCheck: true,
  },

  eslint: {
    config: {
      stylistic: true,
    },
    checker: {
      lintOnStart: true,
      emitWarning: true,
      emitError: false,
    },
  },
} )
