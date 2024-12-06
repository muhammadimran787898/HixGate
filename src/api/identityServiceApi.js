import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'
import { AuthType } from '@src/services/authTypes'

export const checkIdentity = (identificationNumber) => {
  return axiosInstance.get(`${ENDPOINTS.CHECK_IDENTITY_IDENTIFICATION}${identificationNumber}`)
}

// export const fetchClientData = (payload) => {
//   const formattedPayload = encodeURIComponent(JSON.stringify(payload))
//   return axiosInstance.get(`${ENDPOINTS.CHECK_IN_CLIENT_REGISTERY}${formattedPayload}`)
// }

export const fetchClientData = (payload) => {
  return axiosInstance.get(ENDPOINTS.CHECK_IN_CLIENT_REGISTRY_V3, { params: payload })
}

export const checkIdentityWithBasicAuth = (identificationNumber) => {
  return axiosInstance.get(`${ENDPOINTS.CHECK_IDENTITY_IDENTIFICATION}${identificationNumber}`, {
    auth: AuthType.BASIC,
  })
}

export const fetchClientDataWithBasicAuth = (payload) => {
  const formattedPayload = encodeURIComponent(JSON.stringify(payload))
  return axiosInstance.get(`${ENDPOINTS.CHECK_IN_CLIENT_REGISTERY}${formattedPayload}`, {
    auth: AuthType.BASIC,
  })
}
