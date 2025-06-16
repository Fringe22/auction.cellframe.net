import { useDashboardAxiosInstance } from '~/composables/useAxios.js'
import { endpoints } from '~/endpoints/index.js'

import type { WalletDashboardWallets } from '~/types/wallet-dashboard'

const dashboardInstance = useDashboardAxiosInstance

interface ConnectDashboardOptions {
  timeout?: number
  abortController?: AbortController
}

export const connectDashboard = async ( options: ConnectDashboardOptions = {} ) => {
  const { timeout = 60000, abortController } = options

  const controller = abortController || new AbortController()

  const timeoutId = setTimeout( () => {
    controller.abort( 'Request was aborted (timeout)' )
  }, timeout )

  try {
    const response = await dashboardInstance().get( endpoints.wallet.connect, {
      signal: controller.signal,
      timeout,
    } )

    clearTimeout( timeoutId )

    return response.data
  } catch ( error: any ) {
    clearTimeout( timeoutId )

    if ( error.name === 'AbortError' || error.code === 'ECONNABORTED' ) {
      throw new Error( 'Request was aborted (timeout or forced cancellation)' )
    }

    throw error
  }
}

export const createDashboardAbortController = () => {
  const controller = new AbortController()

  return {
    controller,
    abort: ( reason?: string ) => {
      controller.abort( reason || 'Request was aborted by user' )
    },
  }
}

export const fetchDashboardWallets = async ( id: string ): Promise<WalletDashboardWallets> => {
  const response = await dashboardInstance().get( endpoints.wallet.wallets, {
    params: { id },
  } )
  return response.data
}

export const fetchWalletData = async ( id: string, walletName: string ) => {
  const response = await dashboardInstance().get( endpoints.wallet.wallet_data, {
    params: {
      id,
      walletName,
    },
  } )
  return response.data
}
