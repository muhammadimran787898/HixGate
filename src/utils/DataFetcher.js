// DataFetcher.js
import React, { useEffect, useState } from 'react'
import { useSetAtom } from 'jotai'
import axios from 'axios'
import { boardingPassesAtom, isLoadingAtom } from '@src/atoms'
import { toastNotification } from './ToastNotifications'
import { extractUserError } from './ExractErrors'
import { useFrappeGetDocList } from 'frappe-react-sdk'

const DataFetcher = ({ children }) => {
  const setBoardingPasses = useSetAtom(boardingPassesAtom)
  const setIsLoading = useSetAtom(isLoadingAtom)
  const [organization, setOrganization] = useState('Nairobi Hospital Galleria')

  const encodedOrganization = encodeURIComponent(organization)

  const fetchBoardingPasses = async () => {
    try {
      setIsLoading(true)

      const response = await axios.get(
        `${import.meta.env.VITE_FRAPPE_SERVER_BASE_URL}/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facility_boarding_passes?organization=${encodedOrganization}`,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_FRAPPE_HIECASTLE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_HIECASTLE_ADMIN_API_SECRET}`,
          },
        },
      )

      setBoardingPasses(response.data.message)
      toastNotification('Boarding Passes retrieved successfully', 'success')
    } catch (error) {
      console.error('Failed to fetch boarding passes:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  // Using useFrappeGetDocList hook directly in the component
  // const { data, error, isValidating, mutate } = useFrappeGetDocList('Boarding Pass', {
  //   fields: ['*'],
  // })

  // useEffect(() => {
  //   if (data) {
  //     setBoardingPasses(data)
  //     setIsLoading(false)
  //     toastNotification('Boarding Passes retrieved successfully', 'success')
  //   }
  //   if (error) {
  //     setIsLoading(false)
  //     const errorMessage = extractUserError(error)
  //     toastNotification(errorMessage, 'error')
  //   }
  // }, [data, error])

  // useEffect(() => {
  //   setIsLoading(isValidating)
  // }, [isValidating])

  // You can keep this if you want to use the axios method as wel
  useEffect(() => {
    fetchBoardingPasses()
  }, [organization])

  return children
}

export default DataFetcher
