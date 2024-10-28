import { registerClient } from '@src/api/organizationApi'
import { extractResponseError } from '@src/utils/ExractErrors'
import { useState } from 'react'

export const useRegisterClient = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const updateEntityDetails = async (updatedFacilityData) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await registerClient(updatedFacilityData)
      return response
    } catch (err) {
      const extractedError = extractResponseError(err)
      setError(extractedError)
      throw extractedError
    } finally {
      setIsLoading(false)
    }
  }

  return { updateEntityDetails, isLoading, error }
}
