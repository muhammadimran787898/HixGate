import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'
import { AuthType } from '@src/services/authTypes'

export const fetchSystems = async () => {
  try {
    const authType =
      import.meta.env.VITE_MODE === 'development' ? AuthType.ADMIN_DEVELOP : AuthType.ADMIN
    const response = await axiosInstance.get(ENDPOINTS.FETCH_SYSTEMS, {
      authType,
    })
    return response.data
  } catch (error) {
    throw error
  }
}
