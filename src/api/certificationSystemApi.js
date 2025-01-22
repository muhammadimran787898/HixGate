import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'
import { getCookie } from '@src/utils/CookieUtils'

export const fetchAllCertifiedSystemsAPI = () => {
  const loggedInUserEmail = getCookie('loggedInUserEmail')
  console.log('loggedInUserEmail', loggedInUserEmail)
  return axiosInstance.get(
    `${ENDPOINTS.HIXGATE_FETCH_ALL_CERTIFICATION_SYSTEM}${loggedInUserEmail}`,
  )
}

export const fetchSingleCertifiedSystemAPI = (systemName) => {
  return axiosInstance.get(`${ENDPOINTS.HIXGATE_FETCH_SINGLE_CERTIFICATION_SYSTEM}${systemName}`)
}

export const createCertificationSystemAPI = (data, name) => {
  return axiosInstance.post(`${ENDPOINTS.HIXGATE_CREATE_CERTIFICATION_SYSTEM}`, data)
}

export const updateCertificationSystemAPI = (data, name) => {
  return axiosInstance.put(`${ENDPOINTS.HIXGATE_UPDATE_CERTIFICATION_SYSTEM}${name}`, data)
}

export const deleteCertificationSystemAPI = (systemName) => {
  return axiosInstance.delete(`${ENDPOINTS.HIXGATE_DELETE_CERTIFICATION_SYSTEM}${systemName}`)
}
