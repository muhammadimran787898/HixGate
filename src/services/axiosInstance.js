import axios from 'axios'
import { ENDPOINTS } from '@src/api/apiConfig'
import { generateJWT } from '../utils/JWTGenerator'
import { toastNotification } from '@src/utils/ToastNotifications'

const axiosInstance = axios.create({
  baseURL: ENDPOINTS.BASE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await generateJWT()
    if (token) {
      // config.headers.Authorization = `Bearer ${token}`
      config.headers.Authorization = `token ${import.meta.env.VITE_LOCAL_HIECASTLE_KEY}:${import.meta.env.VITE_LOCAL_HIECASTLE_SECRET}`
    }
    return config
  },
  (e) => Promise.reject(e),
)

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log('error', error)
      toastNotification('error', 'error')
    }
    return Promise.reject(error)
  },
)

export default axiosInstance
