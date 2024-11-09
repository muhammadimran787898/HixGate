import useSWRMutation from 'swr/mutation'
import { registerUser } from '@src/api/userServiceApi'

import { toastNotification } from '@src/utils/ToastNotifications'
import { extractUserError } from '@src/utils/ExractErrors'

export const useRegisterUser = () => {
  const registerUserMutation = async (url, { arg }) => {
    try {
      const data = await registerUser(arg)

      toastNotification(
        'Your account has been created successfully. Please proceed to login.',
        'success',
      )
      return data
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
      console.log(error)
      throw error
    }
  }

  const { trigger, isMutating, data, error } = useSWRMutation('registerUser', registerUserMutation)

  return {
    triggerRegisterUser: trigger,
    isLoading: isMutating,
    registerUserData: data,
    registerUserError: error,
  }
}
