import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const fetchProductDocumentation = () => {
  const data = { custom_target: 'AfyaLink', filters: {} } // constant payload
  return axiosInstance.post(`${ENDPOINTS.HIXGATE_FETCH_DOC}`, data)
}
