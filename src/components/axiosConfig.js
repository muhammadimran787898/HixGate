import axios from 'axios'

const setupAxiosInterceptors = (handleLogout) => {
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        handleLogout()
      }
      return Promise.reject(error)
    },
  )
}

export default setupAxiosInterceptors
