import { AuthType } from '@src/services/authTypes'
import axiosInstance from '../services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const createBoardingPass = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.CREATE_BOARDING_PASS, data)
    return response // Explicitly return the response
  } catch (error) {
    throw error
  }
}
export const editBoardingPass = async (id, data) => {
  const authType =
    import.meta.env.VITE_MODE === 'development' ? AuthType.ADMIN_DEVELOP : AuthType.ADMIN
  try {
    const response = await axiosInstance.put(`${ENDPOINTS.EDIT_BOARDING_PASS}${id}`, data, {
      authType,
    })
    return response
  } catch (error) {
    throw error
  }
}

export const getBoardingPasses = () => {
  return axiosInstance.get(ENDPOINTS.FETCH_USER_BOARDING_PASS)
}
