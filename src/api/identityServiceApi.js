import axiosInstance from '../services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const checkIdentity = (identificationNumber) => {
  return axiosInstance.get(`${ENDPOINTS.CHECK_IDENTITY_IDENTIFICATION}${identificationNumber}`)
}

export const fetchClientData = (payload) => {
  const formattedPayload = encodeURIComponent(JSON.stringify(payload))
  return axiosInstance.get(`${ENDPOINTS.CHECK_IN_CLIENT_REGISTERY}${formattedPayload}`)
}
