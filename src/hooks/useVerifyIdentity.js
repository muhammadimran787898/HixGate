// src/hooks/useVerifyIdentity.js
import useSWRMutation from 'swr/mutation'

import { checkIdentity, fetchClientData } from '../api/identityServiceApi'
import { extractUserError } from '../utils/ExractErrors'
import { toastNotification } from '@src/utils/ToastNotifications'

export const useCheckIdentity = () => {
  const checkIdentityMutation = async (url, { arg }) => {
    try {
      const data = await checkIdentity(arg)
      return data
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification('Identity Check Failed', 'error')
      throw error
    }
  }

  const { trigger, isMutating, data, error } = useSWRMutation(
    'checkIdentity',
    checkIdentityMutation,
  )

  return {
    triggerCheckIdentity: trigger,
    isCheckingIdentity: isMutating,
    checkIdentityData: data,
    checkIdentityError: error,
  }
}

export const useFetchClientData = () => {
  const fetchClientDataMutation = async (url, { arg }) => {
    try {
      const data = await fetchClientData(arg)
      return data
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification('Fetch Client Data Failed', 'error')
      throw error
    }
  }

  const { trigger, isMutating, data, error } = useSWRMutation(
    'fetchClientData',
    fetchClientDataMutation,
  )

  return {
    triggerFetchClientData: trigger,
    isFetchingClientData: isMutating,
    fetchClientData: data,
    fetchClientDataError: error,
  }
}
