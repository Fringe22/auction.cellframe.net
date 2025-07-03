import { defineStore } from 'pinia'
import type { Auction } from '~/types/auction'

export const useAuctionStore = defineStore( 'auction', {
  state: () => ( {
    activeAuction: null as Auction | null,
  } ),

  actions: {
    setActiveAuction( auction: Auction ) {
      this.activeAuction = auction
    }
  },

  getters: {
  }
} ) 
