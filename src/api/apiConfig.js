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
  FETCH_BOARDING_PASS_PRIVATE_KEY: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_user_boarding_pass?email=`,
  HIXGATE_GENERATE_CLIENT_KEYS: `${API_BASE_URL}/hiecastle-local/api/method/identity_auth.identity_auth.doctype.identity_auth_settings.identity_auth_settings.generate_client_keys_no_agent`,

  // DIRECT OR LOCAL
  FETCH_BOARDING_PASS_PRIVATE_KEY_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.doctype.boarding_pass.boarding_pass.fetch_private_key?boarding_pass_name=`,
  FETCH_USER_BOARDING_PASS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_user_boarding_pass?email=`,
  CREATE_BOARDING_PASS_DIRECT: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.create_boarding_pass`,
  FETCH_CURRENT_USER_DETAILS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.user.find_hie_developer?email=`,
  HIXGATE_FETCH_FACILITIES_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user?email=`,
  HIXGATE_GENERATE_CLIENT_KEYS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/identity_auth.identity_auth.doctype.identity_auth_settings.identity_auth_settings.generate_client_keys_no_agent`,
}

export { API_BASE_URL, FRAPPE_BASE_URL, ENDPOINTS }
