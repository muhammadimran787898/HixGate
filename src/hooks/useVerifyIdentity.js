import useSWRMutation from 'swr/mutation'

import { checkIdentity, fetchClientData } from '../api/identityServiceApi'
import { extractUserError } from '../utils/ExractErrors'
import { toastNotification } from '@src/utils/ToastNotifications'
import { decryptPIIData } from '@src/utils/DecryptPII'

export const useCheckIdentity = () => {
  const checkIdentityMutation = async (arg) => {
    try {
      const data = await checkIdentity(arg)
      return data.data
    } catch (error) {
      // const errorMessage = extractUserError(error)
      toastNotification('Identity Check Failed', 'error')
      throw error
    }
  }

  return {
    checkIdentityMutation,
  }
}

export const useFetchClientData = () => {
  const private_key_pem =
    import.meta.env.VITE_MODE === 'development'
      ? import.meta.env.VITE_CR_UAT_PRIVATE_KEY_PEM
      : import.meta.env.VITE_CR_PROD_PRIVATE_KEY_PEM
  const fetchClientDataMutation = async (arg) => {
    try {
      const data = await fetchClientData(arg)
      if (data.data.message.total > 0 && data.data.message.result.length > 0) {
        const encrypted_pii = data.data.message.result[0]._pii
        if (encrypted_pii) {
          const decrypted_pii = await decryptPIIData(encrypted_pii, private_key_pem)
          return { status: true, data: decrypted_pii }
        }
      }
      return { status: false, data: data.data }
    } catch (error) {
      // const errorMessage = extractUserError(error)
      toastNotification('Fetch Client Data Failed', 'error')
      throw error
    }
  }

  return {
    triggerFetchClientData: fetchClientDataMutation,
  }
}
