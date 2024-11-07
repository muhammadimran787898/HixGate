import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const sendHixgateOTP = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.HIXGATE_SEND_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}

export const validateHixgateOTP = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.HIXGATE_VALIDATE_OTP, data)
    return response.data
  } catch (error) {
    throw error
  }
}

export const sendTiberbuOTP = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.TIBERBU_SEND_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}

export const validateTiberbuOTP = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.TIBERBU_VALIDATE_OTP, data)
    return response
  } catch (error) {
    throw error
  }
}
