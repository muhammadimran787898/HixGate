import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'
import { AuthType } from '@src/services/authTypes'

export const fetchSystems = async () => {
  try {
    const response = await axiosInstance.get(ENDPOINTS.FETCH_SYSTEMS, {
      auth: AuthType.ADMIN_DEVELOP,
    })
    return response.data
  } catch (error) {
    throw error
  }
}
