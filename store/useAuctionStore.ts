import { defineStore } from 'pinia'
import type { Auction } from '~/types/auction'

export const useAuctionStore = defineStore( 'auction', {
  state: () => ( {
    activeAuction: null as Auction | null,
    targetAmount: 250000 as number,
  } ),

  actions: {
    setActiveAuction( auction: Auction ) {
      this.activeAuction = auction
    }
  },

  getters: {
  }
} ) 
