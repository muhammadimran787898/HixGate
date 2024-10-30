import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const sendHixgateOtp = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.HIXGATE_SEND_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}

export const validateHixgateOtp = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.HIXGATE_VALIDATE_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}

export const sendTiberbuOtp = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.TIBERBU_SEND_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}

export const validateTiberbuOtp = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.TIBERBU_VALIDATE_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}
