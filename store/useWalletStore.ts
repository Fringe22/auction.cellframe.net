import { defineStore } from 'pinia'
import type { WalletWithData } from '~/types/wallet-dashboard'

export const useWalletStore = defineStore( 'wallet', {
  state: () => ( {
    walletId: useCookie( 'walletId' ),
    userWallets: [] as WalletWithData[],
    currentUserWallet: null as WalletWithData | null
  } ),

  actions: {
    async setWalletId( id: string ) {
      const walletIdCookie = useCookie( 'walletId', {
        maxAge: 1800,
        sameSite: 'lax',
        secure: true
      } )
      walletIdCookie.value = id
      this.walletId = id
    },

    clearWalletId() {
      const walletIdCookie = useCookie( 'walletId' )
      walletIdCookie.value = null
      this.walletId = null
    },

    setUserWallets( wallets: WalletWithData[] ) {
      this.userWallets = wallets
    },

    setCurrentUserWallet( wallet: WalletWithData ) {
      this.currentUserWallet = wallet
    },

    resetData() {
      this.clearWalletId()
      this.userWallets = []
      this.currentUserWallet = null
    }
  },

  getters: {
    getWalletId: state => state.walletId
  }
} )
