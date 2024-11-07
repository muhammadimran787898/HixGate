const API_BASE_URL = import.meta.env.VITE_PROD_PROXY_BASE_URL
const FRAPPE_BASE_URL = import.meta.env.VITE_FRAPPE_SERVER_BASE_URL

const ENDPOINTS = {
  HIE_CLIENT: `${API_BASE_URL}/hiecastle-direct`,
  HIXGATE_FETCH_FACILITIES: `${API_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user?email=`,
  DEACTIVATE_USER: `${FRAPPE_BASE_URL}/api/method/hie_castle.hie_castle.api.user.deactivate_user`,
  AFYA_YANGU_REGISTRATION: `https://afyayangu.go.ke/#/registration`,
  FETCH_CURRENT_USER_DETAILS: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?email=`,

  FETCH_USER_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-fetch-user-boarding-pass?email=`,
  CREATE_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-create-boarding-pass`,
  EDIT_BOARDING_PASS: `${API_BASE_URL}/hiecastle-direct/api/resource/Boarding Pass/`,

  FETCH_SYSTEMS: `${API_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_systems`,

  // FETCH_SYSTEMS_Old: `${API_BASE_URL}/hiecastle/hixgate-fetch-systems`,
  // FETCH_SYSTEMS: `${API_BASE_URL}/hixgate-fetch-systems`,

  HIXGATE_SEND_OTP: `${API_BASE_URL}/hiecastle/hixgate-send-otp`,
  HIXGATE_VALIDATE_OTP: `${API_BASE_URL}/hiecastle/hixgate-validate-otp`,
  TIBERBU_SEND_OTP: `${API_BASE_URL}/clientregistry/tiberbu-send-otp`,
  TIBERBU_VALIDATE_OTP: `${API_BASE_URL}/clientregistry/tiberbu-validate-otp`,

  CHECK_IDENTITY_IDENTIFICATION: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?identification_number=`,
  CHECK_IN_CLIENT_REGISTERY: `${API_BASE_URL}/clientregistry/client-registry/fetch-client?payload=`,

  HIECASTLE_DIRECT: `${API_BASE_URL}/hiecastle-direct`,
  HIXGATE_REGISTER_CLIENT: `${API_BASE_URL}/hiecastle/hixgate-register-client`,

  HEALTHPRO_SEND_OTP: `${API_BASE_URL}/healthpro/healthpro-send-otp`,
  HEALTHPRO_VALIDATE_OTP: `${API_BASE_URL}/healthpro/healthpro-validate-otp`,
  HEALTHPRO_FETCH_ORGANIZATION: `${API_BASE_URL}/healthpro/healthpro-fetch-organization`,

  ADD_COMMENT: `${API_BASE_URL}/helpdesk/api/resource/Communication`,
  TICKET_URL: `${API_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,

  // RESET_PASSWORD: `${API_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.user.reset_password`,
  RESET_PASSWORD: `${API_BASE_URL}/hiecastle/hixgate-reset-password`,
  REGISTER_USER: `${API_BASE_URL}/hiecastle/hixgate-user-registration`,

  API_DOCUMENTATION_URL: `${API_BASE_URL}/documentation/docs.json`,
  SPEC_URL: `${API_BASE_URL}/documentation/kenyahie.json`,
}

export { API_BASE_URL, FRAPPE_BASE_URL, ENDPOINTS }
