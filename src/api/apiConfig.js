const API_BASE_URL = import.meta.env.VITE_PROD_PROXY_BASE_URL
const FRAPPE_BASE_URL = import.meta.env.VITE_FRAPPE_SERVER_BASE_URL
const FILE_SERVER_URL = 'https://afyalink-test.dha.go.ke'

const ENDPOINTS = {
  HIE_CLIENT: `${API_BASE_URL}/hiecastle-direct`,
  HIXGATE_FETCH_FACILITIES: `${API_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user?email=`,
  DEACTIVATE_USER: `${FRAPPE_BASE_URL}/api/method/hie_castle.hie_castle.api.user.deactivate_user`,
  AFYA_YANGU_REGISTRATION: `https://afyayangu.go.ke/#/registration`,
  FETCH_CURRENT_USER_DETAILS: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?email=`,
  FETCH_USER_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-fetch-user-boarding-pass?email=`,
  CREATE_BOARDING_PASS: `${API_BASE_URL}/hiecastle/hixgate-create-boarding-pass`,
  EDIT_BOARDING_PASS: `${API_BASE_URL}/hiecastle-direct/api/resource/Boarding Pass/`,
  FETCH_HIE_CASTLE_SETTINGS: `${API_BASE_URL}/hiecastle/hixgate-fetch-castle-settings`,
  FILE_UPLOAD: `${API_BASE_URL}/hiecastle/hixgate-file-upload`,
  FILE_UPLOAD_CUSTOM: `http://hiecastle.com/api/method/hie_castle.hie_castle.doctype.hie_compliant_system.hie_compliant_system.upload_hie_documents`,
  // FETCH_HIE_CASTLE_SETTINGS: `http://hiecastle.com/api/method/hie_castle.hie_castle.api.doctype_apis.get_hie_settings`,

  FETCH_SYSTEMS: `${API_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_systems`,

  // FETCH_SYSTEMS: `${API_BASE_URL}/hiecastle/hixgate-fetch-systems`,

  HIXGATE_SEND_OTP: `${API_BASE_URL}/hiecastle/hixgate-send-otp`,
  HIXGATE_VALIDATE_OTP: `${API_BASE_URL}/hiecastle/hixgate-validate-otp`,
  TIBERBU_SEND_OTP: `${API_BASE_URL}/clientregistry/tiberbu-send-otp`,
  TIBERBU_VALIDATE_OTP: `${API_BASE_URL}/clientregistry/tiberbu-validate-otp`,

  CHECK_IDENTITY_IDENTIFICATION: `${API_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?identification_number=`,
  CHECK_IN_CLIENT_REGISTERY: `${API_BASE_URL}/clientregistry/client-registry/fetch-client?payload=`,
  CHECK_IN_CLIENT_REGISTRY_V3: `${API_BASE_URL}/clientregistry/v3/client-registry/fetch-client?`,

  HIECASTLE_DIRECT: `${API_BASE_URL}/hiecastle-direct`,
  HIXGATE_REGISTER_CLIENT: `${API_BASE_URL}/hiecastle/hixgate-register-client`,

  HEALTHPRO_SEND_OTP: `${API_BASE_URL}/healthpro/healthpro-send-otp`,
  HEALTHPRO_VALIDATE_OTP: `${API_BASE_URL}/healthpro/healthpro-validate-otp`,
  HEALTHPRO_FETCH_ORGANIZATION: `${API_BASE_URL}/healthpro/healthpro-fetch-organization`,

  ADD_COMMENT: `${API_BASE_URL}/helpdesk/api/resource/Communication`,
  TICKET_URL: `${API_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,

  RESET_PASSWORD: `${API_BASE_URL}/hiecastle/hixgate-reset-password`,
  REGISTER_USER: `${API_BASE_URL}/hiecastle/hixgate-user-registration`,

  API_DOCUMENTATION_URL: `${API_BASE_URL}/documentation`,
  SPEC_URL: `${API_BASE_URL}/documentation`,
  AFYALINK_WIKI_URL: `${API_BASE_URL}/afyalink-wiki`,
  FETCH_BOARDING_PASS_PRIVATE_KEY: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_user_boarding_pass?email=`,
  HIXGATE_GENERATE_CLIENT_KEYS: `${API_BASE_URL}/hiecastle/hixgate-generate-keys`,

  HIXGATE_CREATE_CERTIFICATION_SYSTEM: `${API_BASE_URL}/hiecastle/hixgate-create-system`,
  HIXGATE_FETCH_ALL_CERTIFICATION_SYSTEM: `${API_BASE_URL}/hiecastle/hixgate-fetch-user-systems?owned_by=`,
  HIXGATE_FETCH_SINGLE_CERTIFICATION_SYSTEM: `${API_BASE_URL}/hiecastle/hixgate-fetch-system?name=`,
  HIXGATE_DELETE_CERTIFICATION_SYSTEM: `${API_BASE_URL}/hiecastle/hixgate-delete-system?name=`,
  HIXGATE_UPDATE_CERTIFICATION_SYSTEM: `${API_BASE_URL}/hiecastle/hixgate-update-system?name=`,

  HIXGATE_FETCH_DOC: `${API_BASE_URL}/hiecastle/hixgate-fetch-docs`,

  // DIRECT OR LOCAL
  FETCH_BOARDING_PASS_PRIVATE_KEY_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.doctype.boarding_pass.boarding_pass.fetch_private_key?boarding_pass_name=`,
  FETCH_USER_BOARDING_PASS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_user_boarding_pass?email=`,
  CREATE_BOARDING_PASS_DIRECT: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.create_boarding_pass`,
  FETCH_CURRENT_USER_DETAILS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.user.find_hie_developer?email=`,
  HIXGATE_FETCH_FACILITIES_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user?email=`,
  HIXGATE_GENERATE_CLIENT_KEYS_LOCAL: `${API_BASE_URL}/hiecastle-local/api/method/identity_auth.identity_auth.doctype.identity_auth_settings.identity_auth_settings.generate_client_keys_no_agent`,
  RESET_PASSWORD_DIRECT: `${API_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.user.reset_password`,
}

export { API_BASE_URL, FRAPPE_BASE_URL, ENDPOINTS, FILE_SERVER_URL }
