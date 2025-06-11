import axios from 'axios'
import { endpoints } from '~/endpoints/index.js'
import { useStore } from '~/store/useStore.ts'

export const useAxiosInstance = () => {
  const runtimeConfig = useRuntimeConfig()
  const baseURL = runtimeConfig.public.NUXT_API_BASE_URL
  const token = useCookie( 'token' ) || null
  const refreshToken = useCookie( 'refresh' ) || null

  const instance = axios.create( {
    baseURL,
    headers: {
      Authorization: `Bearer ${ token.value }`
    },
    params: {},
    options: {}
  } )

  instance.interceptors.response.use(
    response => response,
    async error => {
      const status = error.response ? error.response.status : null
      const originalRequest = error.config
      const store = useStore()
      if ( status === 401 && !originalRequest._retry ) {
        originalRequest._retry = true
        const router = useRouter()
        try {
          if ( refreshToken.value ) {
            const response = await instance.post(
              `${ endpoints.user.refresh }?refresh_token=${ refreshToken.value }`,
              {},
              {
                headers: {
                  Authorization: ''
                }
              }
            )
            const { access, refresh } = response.data

            instance.defaults.headers.Authorization = `Bearer ${ access }`
            originalRequest.headers.Authorization = `Bearer ${ access }`
            await store.setToken( access )
            await store.setRefreshToken( refresh )

            return instance( originalRequest )
          } else {
            store.logout()
            await router.replace( '/login' )
            setPageLayout( 'login' )
          }
        } catch ( refreshError ) {
          store.logout()
          await router.replace( '/login' )
        }
      } else if ( status === 500 ) {
        store.setErrorMessage( error.response.data.detail )
      } else {
        console.error( error )
      }

      return Promise.reject( error )
    }
  )

  return instance
}
