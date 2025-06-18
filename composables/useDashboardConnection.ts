import { ref } from 'vue'
import { connectDashboard } from '~/queries/dashboard_service'

export const useDashboardConnection = () => {
  const isConnecting = ref( false )
  const isConnected = ref( false )
  const connectionError = ref<string | null>( null )
  const dashboardData = ref( null )

  let abortController: AbortController | null = null

  const connect = async ( timeout = 60000 ) => {
    if ( isConnecting.value ) {
      console.warn( 'Connection already in progress' )
      return
    }

    reset()

    abortController = new AbortController()
    isConnecting.value = true

    try {
      const data = await connectDashboard( {
        timeout,
        abortController,
      } )

      dashboardData.value = data
      isConnected.value = true
      connectionError.value = null

      return data
    } catch ( error: any ) {
      isConnected.value = false

      if ( error.name === 'AbortError' ) {
        connectionError.value = 'Connection was canceled'
      } else if ( error.message?.includes( 'timeout' ) ) {
        connectionError.value = 'Connection timeout'
      } else {
        connectionError.value = error.message || 'Connection error'
      }

      throw error
    } finally {
      isConnecting.value = false
    }
  }

  const cancel = ( reason = 'Connection canceled by user' ) => {
    if ( abortController && isConnecting.value ) {
      abortController.abort( reason )
    } else {
      console.warn( 'No active connection to cancel' )
    }
  }

  const reset = () => {
    connectionError.value = null
    isConnected.value = false
    dashboardData.value = null
  }

  const disconnect = () => {
    if ( isConnecting.value ) {
      cancel( 'Disconnect from dashboard' )
    }

    reset()
    isConnecting.value = false
  }

  const quickConnect = () => connect( 30000 )

  const extendedConnect = () => connect( 120000 )

  return {
    isConnecting: readonly( isConnecting ),
    isConnected: readonly( isConnected ),
    connectionError: readonly( connectionError ),
    dashboardData: readonly( dashboardData ),

    connect,
    cancel,
    reset,
    disconnect,
    quickConnect,
    extendedConnect,
  }
}
