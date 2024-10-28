import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'

export const sendOTP = async (facilityCode) => {
  const response = await axiosInstance.post(`${ENDPOINTS.HEALTHPRO_SEND_OTP}`, {
    facility_code: facilityCode,
  })
  return response.data
}
export const verifyOTP = async (otpRecord, otp) => {
  const response = await axiosInstance.post(`${ENDPOINTS.HEALTHPRO_VALIDATE_OTP}`, {
    otp_record: otpRecord,
    otp: otp,
  })
  return response.data
}

export const fetchFacilityDetails = async (facilityCode) => {
  const response = await axiosInstance.get(
    `${ENDPOINTS.HEALTHPRO_FETCH_ORGANIZATION}?facility_code=${facilityCode}`,
  )
  return response.data
}

export const registerClient = async (updatedFacilityData) => {
  const response = await axiosInstance.post(
    `${ENDPOINTS.HIXGATE_REGISTER_CLIENT}`,
    updatedFacilityData,
  )
  return response.data
}
