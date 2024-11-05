import axios from 'axios'
import { AuthType } from './authTypes'
import { ENDPOINTS } from '@src/api/apiConfig'
import { generateJWT } from '@src/utils/JWTGenerator'
import { extractApiError } from '@src/utils/ExractErrors'
import { toastNotification } from '@src/utils/ToastNotifications'

const axiosInstance = axios.create({
  baseURL: ENDPOINTS.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  async (config) => {
    const { authType } = config

    delete config.headers.Authorization

    switch (authType) {
      case AuthType.ADMIN:
        config.headers.Authorization = `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`
        break
      case AuthType.ADMIN_DEVELOP:
        ;`token ${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_SECRET}`
        break

      case AuthType.BASIC:
        const encodedCredentials = btoa(
          `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
        )
        config.headers.Authorization = `Basic ${encodedCredentials}`
        break

      case AuthType.SUPPORT:
        config.headers.Authorization = `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`
        break

      case AuthType.JWT:
      default:
        const token = await generateJWT()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        break
    }

    return config
  },
  (error) => Promise.reject(error),
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error

    if (response) {
      if (response.status === 401) {
        console.error('Authorization Error:', error)
        toastNotification('Unauthorized access - please check your credentials.', 'error')
      } else {
        const errorMessage = extractApiError(error)
        console.error('API Error:', errorMessage)
        toastNotification('API Error:' + errorMessage, 'error')
      }
    } else {
      console.error('Network or Unexpected Error:', error)
      toastNotification('A network error occurred. Please try again.', 'error')
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
