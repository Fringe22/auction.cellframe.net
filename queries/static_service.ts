import { useAxiosInstance } from '~/composables/useAxios.js'
import { endpoints } from '~/endpoints/index.js'
import type { StaticPageBySlug } from '~/types/static'

const instance = useAxiosInstance

export const fetchStaticPages = async () => {
  const response = await instance().get( endpoints.static.static_pages )

  return response.data
}

export const fetchStaticPageBySlug = async ( slug: string ): Promise<StaticPageBySlug> => {
  const response = await instance().get( endpoints.static.page_by_slug.replace( '{:slug}', slug ) )

  return response.data
}
