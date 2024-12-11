import axiosInstance from '@src/services/axiosInstance'
import { ENDPOINTS } from '@src/api/apiConfig'
import useSWR from 'swr'

const fetcher = (url) => axiosInstance.get(url).then((res) => res.data)

const swrOptions = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  refreshInterval: 0,
}

export const useFetchCertificationSystem = (email) => {
  const { data, error, isLoading } = useSWR(
    `${ENDPOINTS.HIXGATE_FETCH_ALL_CERTIFICATION_SYSTEM}${email}`,
    fetcher,
    swrOptions,
  )

  // const cleanedData = data?.message?.data ? removeNullValues(data.message.data) : []

  return {
    certificationSystem: data?.message?.data || [],
    isLoading,
    isError: error,
  }
}
