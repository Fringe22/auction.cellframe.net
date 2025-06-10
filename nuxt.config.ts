// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig( {
  compatibilityDate: '2025-05-15',
	build: {
		transpile: [ 'vue-toastification' ]
	},
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      NUXT_API_BASE_URL: process.env.NUXT_API_BASE_URL,
      NUXT_API_BASE_WS: process.env.NUXT_API_BASE_WS,
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
          @use "~/assets/styles/styles.scss" as *;
          @use "~/assets/styles/modules/colors.scss" as *;
          @use "~/assets/styles/modules/mixins.scss" as *;
          `
        }
      }
    },
    build: {
      sourcemap: false,
      minify: 'esbuild',
    },
  },
  app: {
    head: {
      title: 'Cellframe Auction',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      script: [],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/cellframe-icon.png' }
      ],
      style: [],
      noscript: []
    }
  },

  css: [ '~/assets/styles/main.scss' ],

	plugins: [
		{ src: '~/plugins/toast.js', mode: 'client' }
	],

  modules: [
    [
      '@nuxtjs/eslint-module',
      {
        lintOnStart: true,
        emitWarning: true,
        emitError: true,
        failOnError: true,
      }

    ],
    'nuxt-icons',
    'reka-ui/nuxt'
  ],

  typescript: {
    // typeCheck: true,
  },
} )
