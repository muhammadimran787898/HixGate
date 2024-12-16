import { useState } from 'react'
import {
  fetchAllCertifiedSystemsAPI,
  fetchSingleCertifiedSystemAPI,
  createCertificationSystemAPI,
  updateCertificationSystemAPI,
  deleteCertificationSystemAPI,
} from '@src/api/certificationSystemApi'
} from '@src/api/certificationSystemApi'
import { toastNotification } from '@src/utils/ToastNotifications'
import { useSetAtom } from 'jotai'

export const useCertificationSystems = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [certifiedSystems, setCertifiedSystems] = useState([])
  const setSystemCertification = useSetAtom(systemCrtificationAtom)

  const fetchAllCertifiedSystems = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetchAllCertifiedSystemsAPI()
      setCertifiedSystems(response?.data?.message?.data)
      setSystemCertification(response?.data?.message?.data)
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
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetchSingleCertifiedSystemAPI(systemName)
      setCertifiedSystems(response?.data?.message?.data)
      return response.data
    } catch (err) {
      console.error(`Error fetching certified system "${systemName}":`, err)
      setError(err)
      toastNotification(`Failed to fetch certified system "${systemName}".`, 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const createCertificationSystem = async (data) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await createCertificationSystemAPI(data)
      console.log(response)
      console.log(response.data.message.status_code)
      if (response.data.message.status_code == 400) {
        console.log(response)
        console.log(response.data)
        let parsedMessages = JSON.parse(response.data._server_messages).map((item) =>
          JSON.parse(item),
        )

        // Step 2: Extract the error messages
        let errorMessages = parsedMessages.map((obj) => obj.message)
        errorMessages.forEach((msg, index) => {
          toastNotification(msg, 'error')
        })
        setError(JSON.parse(response.data._server_messages[0]))
      } else {
        setCertifiedSystems((prev) => [...prev, response.data])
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

  const updateCertificationSystem = async (data) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await updateCertificationSystemAPI(data)
      setCertifiedSystems((prev) =>
        prev.map((system) => (system.name === data.name ? response.data : system)),
      )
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

  const deleteCertificationSystem = async (systemName) => {
    setIsLoading(true)
    setError(null)
    try {
      await deleteCertificationSystemAPI(systemName)
      setCertifiedSystems((prev) => prev.filter((system) => system.name !== systemName))
      toastNotification('Certification system deleted successfully!', 'success')
    } catch (err) {
      console.error(`Error deleting certification system "${systemName}":`, err)
      setError(err)
      toastNotification(`Failed to delete certification system "${systemName}".`, 'error')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isLoading,
    error,
    certifiedSystems,
    fetchAllCertifiedSystems,
    fetchSingleCertifiedSystem,
    createCertificationSystem,
    updateCertificationSystem,
    deleteCertificationSystem,
  }
}
