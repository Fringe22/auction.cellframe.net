import { useAxiosInstance } from '~/composables/useAxios.js'
import { endpoints } from '~/endpoints/index.js'

import type { ProjectForm } from '~/types/project'

const instance = useAxiosInstance

export const fetchCreateProject = async ( data: ProjectForm ) => {
  const response = await instance().post( endpoints.project.create, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  } )

  return response.data
}

export const fetchSearchProject = async ( query: string ) => {
  const response = await instance().get( endpoints.project.search, {
    params: {
      query,
    },
  } )

  return response.data
}
