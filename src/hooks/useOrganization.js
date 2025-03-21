import { sendOTP, verifyOTP } from '@src/api/organizationApi'
import { extractUserError } from '@src/utils/ExractErrors'
import { useState } from 'react'
import { toastNotification } from '@src/utils/ToastNotifications'

export const useOrganization = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendOtp = async (facilityCode, showToast = true) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await sendOTP(facilityCode)
      return response
    } catch (err) {
      const errorMessage = extractUserError(err)
      setError(errorMessage)
      showToast && toastNotification(errorMessage, 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const verifyOtp = async (otpRecord, otp, showToast = true) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await verifyOTP(otpRecord, otp)
      return response
    } catch (err) {
      const errorMessage = extractUserError(err)
      setError(errorMessage)
      showToast && toastNotification(errorMessage, 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { sendOtp, verifyOtp, isLoading, error }
}
