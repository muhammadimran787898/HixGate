import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const resetPassword = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.RESET_PASSWORD, data, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
      },
    })
    return response.data
  } catch (error) {
    throw error
  }
}
export const userRegistration = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.REGISTER_USER, data)
    return response.data
  } catch (error) {
    throw error
  }
}
