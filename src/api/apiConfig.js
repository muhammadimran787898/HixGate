const API_BASE_URL = import.meta.env.VITE_PROD_PROXY_BASE_URL
const FRAPPE_BASE_URL = import.meta.env.VITE_FRAPPE_SERVER_BASE_URL

const ENDPOINTS = {
  HIE_CLIENT: `${API_BASE_URL}/hiecastle-direct`,
  HIXGATE_FETCH_FACILITIES: `${API_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user?email=`,
  DEACTIVATE_USER: `${FRAPPE_BASE_URL}/api/method/hie_castle.hie_castle.api.user.deactivate_user`,
  AFYA_YANGU_REGISTRATION: `https://afyayangu.go.ke/#/registration`,
  FETCH_USER_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-fetch-user-boarding-pass?email=`,
  CREATE_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-create-boarding-pass`,
  FETCH_CURRENT_USER_DETAILS: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?email=`,

  CHECK_IDENTITY_IDENTIFICATION: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?identification_number=`,
  CHECK_IN_CLIENT_REGISTERY: `${API_BASE_URL}/clientregistry/client-registry/fetch-client?payload=`,
}

export { API_BASE_URL, FRAPPE_BASE_URL, ENDPOINTS }
