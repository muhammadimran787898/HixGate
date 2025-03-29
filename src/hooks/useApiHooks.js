import useSWR from 'swr'
import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from '@src/api/apiConfig'
import { AuthType } from '@src/services/authTypes'

const fetcher = (url, authType) =>
  axiosInstance.get(url, authType ? { authType } : '').then((res) => res.data)

const swrOptions = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  refreshInterval: 0,
}

export const useFetchUserOrganizations = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.HIXGATE_FETCH_FACILITIES}${email}` : null,
    fetcher,
    swrOptions,
  )

  return {
    organizations: data?.message?.result || [],
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchCertificationSystem = (email) => {
  const { data, error, isLoading } = useSWR(
    `${ENDPOINTS.HIXGATE_FETCH_ALL_CERTIFICATION_SYSTEM}${email}`,
    fetcher,
    swrOptions,
  )

  {
    // console.log(data?.message?.data), 'system'
  }

  return {
    certificationSystem: data?.message?.data,
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchBoardingPassesByUser = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.FETCH_USER_BOARDING_PASS}${email}` : null,
    fetcher,
    swrOptions,
  )

  return {
    boardingPasses: data?.message || [],
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchPrivateKey = (boardingpassname, shouldFetch = false) => {
  const { data, error, isLoading } = useSWR(
    boardingpassname && shouldFetch
      ? `${ENDPOINTS.FETCH_BOARDING_PASS_PRIVATE_KEY}${boardingpassname}`
      : null,
    fetcher,
    swrOptions,
  )

  return {
    privateKey: data?.message.data?.private_key || '',
    message: data?.message?.message || '',
    status: data?.message?.status || '',
    isLoading,
    isError: error || data?.message?.status === 'error',
  }
}

export const useGenerateClientKeys = (generateNow = false) => {
  const { data, error, isLoading } = useSWR(
    generateNow && `${ENDPOINTS.HIXGATE_GENERATE_CLIENT_KEYS}`,
    fetcher,
    swrOptions,
  )

  // console.log('API Response:', data)

  return {
    keys: data?.message.data || '',
    status: data?.message?.status || '',
    isLoading,
    isError: error || data?.message?.status === 'error',
  }
}

const API_BASE_URL = import.meta.env.VITE_PROD_PROXY_BASE_URL
const FETCH_HIE_CASTLE_SETTINGS = `${API_BASE_URL}/hiecastle/hixgate-fetch-castle-settings`

export const useFetchCastleSettings = () => {
  const { data, error, isLoading } = useSWR(
    `${FETCH_HIE_CASTLE_SETTINGS}`,
    fetcher,
    swrOptions,
    AuthType.ADMIN_DEVELOP_LOCAL,
  )
  // const { data, error, isLoading } = useSWR(
  //   [`${ENDPOINTS.FETCH_HIE_CASTLE_SETTINGS}`, AuthType.ADMIN_DEVELOP_LOCAL],
  //   ([url, authType]) => fetcher(url, authType),
  //   swrOptions,
  // )
  // console.log(data)
  return {
    settings: data?.message.data || {},
    status: data?.message?.status || '',
    isLoading,
    isError: error || data?.message?.status === 'error',
  }
}

export const useFetchCurrentUserDetails = (email) => {
  const { data, error } = useSWR(
    email ? `${ENDPOINTS.FETCH_CURRENT_USER_DETAILS}${email}` : null,
    fetcher,
    swrOptions,
  )

  return {
    userDetails: data?.message?.data || {},
    isLoading: !error && !data,
    isError: error,
  }
}
