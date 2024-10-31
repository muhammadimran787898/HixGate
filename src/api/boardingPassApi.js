import axiosInstance from '../services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

// export const createBoardingPass = (data) => {
//   return axiosInstance.post(ENDPOINTS.CREATE_BOARDING_PASS, data)
// }

export const createBoardingPass = async (data) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.CREATE_BOARDING_PASS, data)
    return response // Explicitly return the response
  } catch (error) {
    throw error
  }
}

export const getBoardingPasses = () => {
  return axiosInstance.get(ENDPOINTS.FETCH_USER_BOARDING_PASS_LOCAL)
}
