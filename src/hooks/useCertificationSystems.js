import { useState, useEffect } from 'react'
import useSWR, { mutate } from 'swr'
import { ENDPOINTS } from '@src/api/apiConfig'
import {
  fetchAllCertifiedSystemsAPI,
  fetchSingleCertifiedSystemAPI,
  createCertificationSystemAPI,
  updateCertificationSystemAPI,
  deleteCertificationSystemAPI,
} from '@src/api/certificationSystemApi'
import { toastNotification } from '@src/utils/ToastNotifications'
import { useAtom } from 'jotai'
import { AllsystemcertificationAtom } from '@src/state/atoms/systemCertification'

const { systemCertificationAtom } = AllsystemcertificationAtom

const fetcher = async () => {
  const response = await fetchAllCertifiedSystemsAPI()
  return response?.data?.message?.data
}

export const useCertificationSystems = () => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const [certifiedSystems, setCertifiedSystems] = useAtom(systemCertificationAtom)

  const {
    data,
    error: swrError,
    isValidating,
  } = useSWR('certifiedSystems', fetcher, {
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    refreshInterval: 0,
  })

  useEffect(() => {
    if (data) {
      setCertifiedSystems(data)
    }
    if (swrError) {
      setError(swrError)
      toastNotification('Failed to fetch certified systems.', 'error')
    }
  }, [data, swrError, setCertifiedSystems])

  const fetchAllCertifiedSystems = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetchAllCertifiedSystemsAPI()
      setCertifiedSystems(response?.data?.message?.data)
      mutate('certifiedSystems', response?.data?.message?.data, false)
      return response.data
    } catch (err) {
      console.error('Error fetching all certified systems:', err)
      setError(err)
      toastNotification('Failed to fetch certified systems.', 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const fetchSingleCertifiedSystem = async (systemName) => {
    setError(null)
    try {
      const response = await fetchSingleCertifiedSystemAPI(systemName)
      return response.data
    } catch (err) {
      console.error(`Error fetching certified system "${systemName}":`, err)
      setError(err)
      toastNotification(`Failed to fetch certified system "${systemName}".`, 'error')
      throw err
    }
  }

  const createCertificationSystem = async (data) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await createCertificationSystemAPI(data)
      if (response.data.message.status_code === 400) {
        const parsedMessages = JSON.parse(response.data._server_messages).map((item) =>
          JSON.parse(item),
        )
        const errorMessages = parsedMessages.map((obj) => obj.message)
        errorMessages.forEach((msg) => {
          toastNotification(msg, 'error')
        })
        setError(JSON.parse(response.data._server_messages[0]))
      } else {
        const updatedSystems = [...(certifiedSystems || []), response.data]
        setCertifiedSystems(updatedSystems)
        mutate('certifiedSystems', updatedSystems, false)
        toastNotification('Certification system created successfully!', 'success')
      }
      return response.data
    } catch (err) {
      console.error('Error creating certification system:', err)
      setError(err)
      toastNotification('Failed to create certification system.', 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const updateCertificationSystem = async (data, name) => {
    console.log('data', data, name)
    setIsLoading(true)
    setError(null)
    try {
      const response = await updateCertificationSystemAPI(data, name)
      const updatedSystems = certifiedSystems.map((system) =>
        name === data.name ? response.data : system,
      )
      setCertifiedSystems(updatedSystems)
      mutate('certifiedSystems', updatedSystems, false)
      toastNotification('Certification system updated successfully!', 'success')
      return response.data
    } catch (err) {
      console.error('Error updating certification system:', err)
      setError(err)
      toastNotification('Failed to update certification system.', 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  // const deleteCertificationSystem = async (systemName) => {
  //   setIsLoading(true)
  //   setError(null)
  //   try {
  //     await deleteCertificationSystemAPI(systemName)
  //     const updatedSystems = certifiedSystems.filter((system) => system.name !== systemName)
  //     setCertifiedSystems(updatedSystems)
  //     mutate('certifiedSystems', updatedSystems, false)
  //     toastNotification('Certification system deleted successfully!', 'success')
  //   } catch (err) {
  //     console.error(`Error deleting certification system "${systemName}":`, err)
  //     setError(err)
  //     toastNotification(`Failed to delete certification system "${systemName}".`, 'error')
  //     throw err
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  const deleteCertificationSystem = async (systemName) => {
    setIsLoading(true)
    setError(null)
    try {
      await deleteCertificationSystemAPI(systemName)
      const updatedSystems = certifiedSystems.filter((system) => system.name !== systemName)
      setCertifiedSystems(updatedSystems)
      console.log('updatedSystems', updatedSystems)

      // Update SWR cache for 'certifiedSystems' key
      // mutate('certifiedSystems', updatedSystems, false)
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

      // Show success notification
      toastNotification(`Certification system "${systemName}" deleted successfully!`, 'success')
    } catch (err) {
      console.error(`Error deleting certification system "${systemName}":`, 'error')

      // Set error state and show failure notification
      setError(err)
      toastNotification(`Failed to delete certification system "${systemName}".`, 'error')
      throw err // Re-throw to handle higher up if necessary
    } finally {
      setIsLoading(false) // Always reset loading state
    }
  }

  return {
    certifiedSystems,
    isLoading: isLoading || isValidating,
    error,
    fetchAllCertifiedSystems,
    fetchSingleCertifiedSystem,
    createCertificationSystem,
    updateCertificationSystem,
    deleteCertificationSystem,
  }
}
