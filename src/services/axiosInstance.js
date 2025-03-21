import axios from 'axios'
import { AuthType } from './authTypes'
import { ENDPOINTS } from '@src/api/apiConfig'
import { generateJWT } from '@src/utils/JWTGenerator'
import { extractApiError } from '@src/utils/ExractErrors'
import { toast } from 'react-toastify' // or your existing toast notification system

// Flag to track if the offline notification has been shown
let isOfflineToastVisible = false

// Listen for the 'online' event to notify the user when connectivity is restored
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('online', () => {
    // Only show restoration toast if an offline error was previously shown
    if (isOfflineToastVisible) {
      toast.success('Internet connection restored')
      isOfflineToastVisible = false
    }
  })
}

const axiosInstance = axios.create({
  baseURL: ENDPOINTS.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // withCredentials: true,
})

axiosInstance.interceptors.request.use(
  async (config) => {
    const { authType, jwtMode } = config

    delete config.headers.Authorization

    switch (authType) {
      case AuthType.ADMIN:
        config.headers.Authorization = `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`
        break

      case AuthType.ADMIN_DEVELOP:
        config.headers.Authorization = `token ${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_SECRET}`
        break

      case AuthType.ADMIN_DEVELOP_LOCAL:
        config.headers.Authorization = `token ${import.meta.env.VITE_LOCAL_HIECASTLE_KEY}:${import.meta.env.VITE_LOCAL_HIECASTLE_SECRET}`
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
        const token = await generateJWT(jwtMode)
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
      } else {
        const errorMessage = extractApiError(error)
        console.error('API Error:', errorMessage)
      }
    } else {
      // Check the browser's online status.
      if (!navigator.onLine) {
        // Show the "No internet connection" toast only once.
        if (!isOfflineToastVisible) {
          toast.error('No internet connection')
          isOfflineToastVisible = true
        }
      } else {
        console.error('Network or Unexpected Error:', error)
      }
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
