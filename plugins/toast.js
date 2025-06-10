import Toast from 'vue-toastification'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin( nuxtApp => {
  const options = {}
  nuxtApp.vueApp.use( Toast, options )
} )
