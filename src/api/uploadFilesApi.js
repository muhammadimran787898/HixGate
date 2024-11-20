// services/fileUploadService.js
import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from './apiConfig'
import { AuthType } from '@src/services/authTypes'

export const fileUploaderAPI = (formData, onUploadProgress) => {
  return axiosInstance.post(ENDPOINTS.FILE_UPLOAD_CUSTOM, formData, {
    authType: AuthType.ADMIN_DEVELOP_LOCAL,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      const progress = Math.round((progressEvent.loaded * 100000) / progressEvent.total)
      onUploadProgress?.(progress)
    },
  })
}
export const deleteFileAPI = (formData, onUploadProgress) => {
  return axiosInstance.post(ENDPOINTS.FILE_UPLOAD_CUSTOM, formData, {
    authType: AuthType.ADMIN_DEVELOP_LOCAL,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}
export const getFilesAPI = (formData, onUploadProgress) => {
  return axiosInstance.post(ENDPOINTS.FILE_UPLOAD_CUSTOM, formData, {
    authType: AuthType.ADMIN_DEVELOP_LOCAL,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}
