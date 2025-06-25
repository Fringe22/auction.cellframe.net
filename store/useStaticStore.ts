import { defineStore } from 'pinia'
import type { StaticPage } from '~/types/static'

export const useStaticStore = defineStore( 'static', {
  state: () => ( {
    pages: [] as StaticPage[],
  } ),

  actions: {
    setPages( pages: StaticPage[] ) {
      this.pages = pages
    }
  },

  getters: {
    getPages: state => state.pages
  }
} ) 
