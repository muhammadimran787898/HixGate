import { checkIdentity, fetchClientData } from '@src/api/identityServiceApi'
import useSWRMutation from 'swr/mutation'

export const useCheckIdentity = () => {
  return useSWRMutation(
    'checkIdentity', // Key
    async (key, { arg }) => {
      const response = await checkIdentity(arg)
      return response.data
    },
  )
}

export const useFetchClientData = () => {
  return useSWRMutation(
    'fetchClientData', // Key
    async (key, { arg }) => {
      const response = await fetchClientData(arg)
      return response.data
    },
  )
}
