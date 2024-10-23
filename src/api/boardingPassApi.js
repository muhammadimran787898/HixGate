import axiosInstance from '../services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const createBoardingPass = (data) => {
  return axiosInstance.post(ENDPOINTS.CREATE_BOARDING_PASS_DIRECT, data)
}

export const getBoardingPasses = () => {
  return axiosInstance.get(ENDPOINTS.FETCH_USER_BOARDING_PASS_DIRECT)
}
