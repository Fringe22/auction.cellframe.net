import axios from 'axios'

export const useDashboardAxiosInstance = () => {
  const runtimeConfig = useRuntimeConfig()
  const dashboardBaseURL = runtimeConfig.public.NUXT_WALLET_ENGINE_URL

  const dashboardInstance = axios.create( {
    baseURL: dashboardBaseURL,
    headers: {},
    params: {},
  } )

  dashboardInstance.interceptors.response.use(
    ( response ) => response,
    ( error ) => {
      const status = error.response ? error.response.status : null

      if( status === 401 ) {
        console.error( 'Unauthorized request for Dashboard' )
      } else if( status === 500 ) {
        console.error( 'Server error for Dashboard' )
      } else {
        console.log( error )
      }

      return Promise.reject( error )
    }
  )

  return dashboardInstance
}
