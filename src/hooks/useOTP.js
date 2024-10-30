// src/hooks/useOTP.js

import { useState } from 'react'
import {
  sendHixgateOtp,
  validateHixgateOtp,
  sendTiberbuOtp,
  validateTiberbuOtp,
} from '../api/otpApi'
import { toastNotification } from '../utils/ToastNotifications'
import { extractUserError } from '../utils/ExractErrors'

export const useOTP = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(false)

  const sendHixgateOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await sendHixgateOtp(data)
      return response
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
      const response = await validateHixgateOtp(data)
      if (response.message.status === 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
      }
      return response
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
      const response = await sendTiberbuOtp(data)
      return response
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const validateTiberbuOtp = async (data) => {
    setIsLoading(true)
    try {
      const response = await validateTiberbuOtp(data)
      return response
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
