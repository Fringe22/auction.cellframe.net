import { useActiveToken } from '~/composables/useActiveToken'
import { fetchDashboardWallets, fetchWalletData } from '~/queries/dashboard_service'

import type { Token, WalletDashboardWallets } from '~/types/wallet-dashboard'

export const useWallets = () => {
  const fetchWalletsWithData = async ( walletId: string ) => {
    try {
      const wallets: WalletDashboardWallets = await fetchDashboardWallets( walletId )

      if ( !wallets.data || wallets.data.length === 0 ) {
        return []
      }

      const walletDataPromises = wallets.data.map( wallet =>
        fetchWalletData( walletId, wallet.name ).catch( error => {
          console.error( `Error fetching data for wallet ${ wallet.name }:`, error )
          return null
        } )
      )

      const walletsWithDataResults = await Promise.all( walletDataPromises )

      const walletsWithData = wallets.data.map( ( wallet, index ) => {
        const walletData = walletsWithDataResults[ index ]
        return {
          ...wallet,
          walletData: walletData?.data || null
        }
      } )

      const filteredWallets = walletsWithData
        .map( wallet => {
          if ( !wallet.walletData || !Array.isArray( wallet.walletData ) || wallet.walletData.length === 0 ) {
            return null
          }

          const filteredWalletData = wallet.walletData.filter(
            networkData =>
              networkData.tokens &&
              networkData.tokens.some(
                ( token: Token ) => token.tokenName === useActiveToken() && parseFloat( token.balance ) > 0
              )
          )

          return filteredWalletData.length > 0
            ? {
              ...wallet,
              walletData: filteredWalletData
            }
            : null
        } )
        .filter( wallet => wallet !== null )

      return filteredWallets
    } catch ( error ) {
      console.error( 'Error fetching wallets with data:', error )
      throw error
    }
  }

  return {
    fetchWalletsWithData
  }
}
