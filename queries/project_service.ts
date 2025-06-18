import { useAxiosInstance } from '~/composables/useAxios.js'
import { endpoints } from '~/endpoints/index.js'

import type { ProjectForm } from '~/types/project'

const instance = useAxiosInstance

export const fetchCreateProject = async ( data: ProjectForm ) => {
  const response = await instance().post( endpoints.project.create, data )

  return response.data
}
