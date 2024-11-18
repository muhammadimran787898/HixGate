// src/hooks/useOTP.js

import { useState } from 'react'
import {
  sendHixgateOTP,
  validateHixgateOTP,
  sendTiberbuOTP,
  validateTiberbuOTP,
} from '../api/otpApi'
import { toastNotification } from '../utils/ToastNotifications'

export const useOTP = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(false)

  const sendHixgateOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await sendHixgateOTP(data)
      return response.data
    } catch (error) {
      console.error('Error sending Hixgate OTP:', error)
      setError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const validateHixgateOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await validateHixgateOTP(data)
      if (response.message.status === 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
      }
      return response.data
    } catch (error) {
      setError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const sendTiberbuOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await sendTiberbuOTP(data)
<<<<<<< HEAD
      return response.data
=======
      return response
>>>>>>> 122e3f8 (feat: otp api and hook)
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const validateTiberbuOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await validateTiberbuOTP(data)
<<<<<<< HEAD
      return response.data
=======
      return response
>>>>>>> 122e3f8 (feat: otp api and hook)
    } catch (error) {
      setError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isLoading,
    error,
    sendHixgateOtp,
    validateHixgateOtp,
    sendTiberbuOtp,
    validateTiberbuOtp,
  }
}
