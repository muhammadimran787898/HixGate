import useSWR from 'swr'
import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from '@src/api/apiConfig'

const fetcher = (url) => axiosInstance.get(url).then((res) => res.data)

const swrOptions = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  refreshInterval: 0,
}
export const useFetchUserOrganizations = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.HIXGATE_FETCH_FACILITIES_LOCAL}${email}` : null,
    fetcher,
    swrOptions,
  )

  return {
    organizations: data?.message?.result || [],
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchBoardingPassesByUser = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.FETCH_USER_BOARDING_PASS_LOCAL}${email}` : null,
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
      ? `${ENDPOINTS.FETCH_BOARDING_PASS_PRIVATE_KEY_LOCAL}${boardingpassname}`
      : null,
    fetcher,
    swrOptions,
  )

  // console.log('API Response:', data)

  return {
    privateKey: data?.message.data?.private_key || '',
    message: data?.message?.message || '',
    status: data?.message?.status || '',
    isLoading,
    isError: error || data?.message?.status === 'error',
  }
}

export const useFetchCurrentUserDetails = (email) => {
  const { data, error } = useSWR(
    email ? `${ENDPOINTS.FETCH_CURRENT_USER_DETAILS_LOCAL}${email}` : null,
    fetcher,
    swrOptions,
  )

  return {
    userDetails: data?.message?.data || {},
    isLoading: !error && !data,
    isError: error,
  }
}
