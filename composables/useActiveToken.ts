import { walletConfig } from '~/walletconfig'

export const useActiveToken = () => {
  const runtimeConfig = useRuntimeConfig()
  const environment = runtimeConfig.public.NUXT_ENV || 'test'

  const token = environment === 'production' ? walletConfig.main.token : walletConfig.test.token

  return token
}
