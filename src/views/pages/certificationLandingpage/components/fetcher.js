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

export const useSingleCertificationSystem = (name) => {
  const { data, error, isLoading } = useSWR(
    `${ENDPOINTS.HIXGATE_FETCH_SINGLE_CERTIFICATION_SYSTEM}${name}`,
    fetcher,
    swrOptions,
  )

  // const cleanedData = data?.message?.data ? removeNullValues(data.message.data) : []

  return {
    singlecertificate: data?.message?.data || [],
    isLoading,
    isError: error,
  }
}

export const useDeleteCertificationSystemS = (name) => {
  const DeleteCertificationSystem = async () => {
    try {
      await axiosInstance.delete(`${ENDPOINTS.HIXGATE_DELETE_CERTIFICATION_SYSTEM}${systemName}`)

      mutate(
        ENDPOINTS.HIXGATE_FETCH_ALL_CERTIFICATION_SYSTEM,
        (data) => ({
          ...data,
          message: {
            ...data.message,
            data: data.message.data.filter((system) => system.name !== name),
          },
        }),
        false,
      )

      toastNotification(`Certification system "${name}" deleted successfully!`, 'success')
    } catch (error) {
      toastNotification(`Failed to delete certification system "${name}".`, 'error')
      throw error
    }
  }

  return { DeleteCertificationSystem }
}
