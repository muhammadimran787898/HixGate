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
  try {
    const response = await axiosInstance.put(`${ENDPOINTS.EDIT_BOARDING_PASS}${id}`, data, {
      headers: {
        Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
      },
    })
    return response
  } catch (error) {
    throw error
  }
}

export const getBoardingPasses = () => {
  return axiosInstance.get(ENDPOINTS.FETCH_USER_BOARDING_PASS)
}
