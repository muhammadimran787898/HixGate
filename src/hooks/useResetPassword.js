import useSWRMutation from 'swr/mutation'
import { resetPassword } from '@src/api/userServiceApi'
import { extractUserError } from '@src/utils/ExractErrors'
import { toastNotification } from '@src/utils/ToastNotifications'

export const useResetPassword = () => {
  const resetPasswordMutation = async (url, { arg }) => {
    try {
      const data = await resetPassword(arg)

      toastNotification(
        'Your password has been reset successfully. Please proceed to login.',
        'success',
      )
      return data
    } catch (error) {
      const errorMessage = extractUserError(error)

      toastNotification('Password Reset Failed', 'error')
      throw error
    }
  }

  const { trigger, isMutating, data, error } = useSWRMutation(
    'resetPassword',
    resetPasswordMutation,
  )

  return {
    triggerResetPassword: trigger,
    isLoading: isMutating,
    resetPasswordData: data,
    resetPasswordError: error,
  }
}
