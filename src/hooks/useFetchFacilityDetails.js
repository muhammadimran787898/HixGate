// src/components/hooks/useFetchFacilityDetails.js

import useSWR from 'swr'
import { useAtom } from 'jotai'
import { useEffect } from 'react'
import { ENDPOINTS } from '@src/api/apiConfig'
import { fetchFacilityDetails } from '@src/api/organizationApi'
import { extractUserError } from '@src/utils/ExractErrors'

export const useFetchFacilityDetails = (facilityCode, isVerified) => {
  const [, setFacilityData] = useAtom(facilityDataAtom)

  const { data, error, isLoading } = useSWR(
    isVerified && facilityCode
      ? `${ENDPOINTS.HEALTHPRO_FETCH_ORGANIZATION}?facility_code=${facilityCode}`
      : null,
    () => fetchFacilityDetails(facilityCode),
  )

  useEffect(() => {
    if (data && data.message) {
      setFacilityData(data)
    }
  }, [data, setFacilityData])

  useEffect(() => {
    if (error) {
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    }
  }, [error])

  return { facilityDetails: data, isLoading, isError: error }
}
