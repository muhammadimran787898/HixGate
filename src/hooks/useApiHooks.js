import useSWR from 'swr'
import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from '@src/api/apiConfig'

const fetcher = (url) => axiosInstance.get(url).then((res) => res.data)

export const useFetchUserOrganizations = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.HIXGATE_FETCH_FACILITIES}${email}` : null,
    fetcher,
  )

  return {
    organizations: data?.message?.result || [],
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchBoardingPassesByUser = (email) => {
  const { data, error, isLoading } = useSWR(
    email ? `${ENDPOINTS.FETCH_USER_BOARDING_PASS}${email}` : null,
    fetcher,
  )

  return {
    boardingPasses: data?.message || [],
    isLoading: isLoading,
    isError: error,
  }
}

export const useFetchCurrentUserDetails = (email) => {
  const { data, error } = useSWR(
    email ? `${ENDPOINTS.HIE_CLIENT}/hixgate-fetch-hie-developer?email=${email}` : null,
    fetcher,
  )

  return {
    userDetails: data?.message?.data || {},
    isLoading: !error && !data,
    isError: error,
  }
}
