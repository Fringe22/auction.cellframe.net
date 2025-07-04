import axios from 'axios'

export const useDashboardAxiosInstance = () => {
  const WALLET_ENGINE_URL = 'http://127.0.0.1:8045'

  const dashboardInstance = axios.create( {
    baseURL: WALLET_ENGINE_URL,
    headers: {},
    params: {},
  } )

  dashboardInstance.interceptors.response.use(
    response => response,
    error => {
      const status = error.response ? error.response.status : null

      if( status === 401 ) {
        console.error( 'Unauthorized request for Dashboard' )
      } else if( status === 500 ) {
        console.error( 'Server error for Dashboard' )
      } else {
        console.log( error )
      }

      return Promise.reject( error )
    },
  )

  return dashboardInstance
}

export const useAxiosInstance = () => {
  const config = useRuntimeConfig()

  const instance = axios.create( {
    baseURL: config.public.NUXT_PUBLIC_API_URL,
    headers: {},
    params: {},
  } )

  instance.interceptors.response.use(
    response => response,
    error => {
      const status = error.response ? error.response.status : null

      if( status === 401 ) {
        console.error( 'Unauthorized' )
      } else if( status === 500 ) {
        console.error( 'Server error' )
      } else {
        console.error( error )
      }

      return Promise.reject( error )
    },
  )

  return instance
}
