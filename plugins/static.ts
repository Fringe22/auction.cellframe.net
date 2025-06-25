import { fetchStaticPages } from '~/queries/static_service'
import { useStaticStore } from '~/store/useStaticStore'

export default defineNuxtPlugin( async ( _nuxtApp ) => {
  const staticStore = useStaticStore()

  await callOnce( async () => {
    try {
      const { pages } = await fetchStaticPages()
      staticStore.setPages( pages )
    } catch ( error ) {
      console.error( 'Failed to fetch static pages:', error )
    }
  } )
} ) 
