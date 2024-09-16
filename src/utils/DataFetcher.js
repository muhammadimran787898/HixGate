import React, { useEffect } from 'react'
import axios from 'axios'
import { useGlobalData } from '@src/GlobalDataContext'
import { getCookie } from '@src/components/Cookies'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const DataFetcher = ({ children }) => {
  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const currentUserEmail = getCookie('loggedInUserEmail')
  console.log(currentUserEmail)

  useEffect(() => {
    console.log('fetching data')
    const fetchData = async () => {
      setIsLoading(true)
      if (currentUserEmail) {
        await fetchUserOrganizations()
      }
      setIsLoading(false)
    }
    fetchData()
  }, [
    currentUserEmail,
    setIsLoading,
    setUserOrganizations,
    setUserBoardingPasses,
    setBoardingPassCounts,
  ])

  const fetchUserOrganizations = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user`,
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user`,
        { email: currentUserEmail },
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            // Authorization: `Basic ${encodedCredentials}`,
          },
        },
      )

      console.log(response)
      console.log('Fetch successful')
      const organizations = response.data.message.result || []
      console.log(organizations)

      setUserOrganizations(organizations)
      if (organizations.length > 0) {
        await fetchAllBoardingPasses(organizations)
      }
    } catch (error) {
      console.error('Failed to fetch organizations:', error)
      // Handle error (e.g., show toast notification)
    }
  }

  const fetchAllBoardingPasses = async (organizations) => {
    const allBoardingPasses = []
    for (const org of organizations) {
      try {
        const passes = await fetchBoardingPassesByOrganization(org.organization_name)
        if (passes) {
          const orgBoardingPasses = passes?.map((pass) => ({
            ...pass,
            organization: org.organization_name,
          }))
          allBoardingPasses.push(...orgBoardingPasses)
        }
        console.log(allBoardingPasses)
      } catch (error) {
        console.error(`Error fetching boarding passes for ${org.organization_name}:`, error)
      }
    }
    setUserBoardingPasses(allBoardingPasses)
    updateBoardingPassCounts(allBoardingPasses)
  }

  const fetchBoardingPassesByOrganization = async (organizationName) => {
    try {
      const encodedOrganization = encodeURIComponent(organizationName)
      const response = await axios.get(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-boarding-pass?organization=${encodedOrganization}`,
        {
          headers: {
            Authorization: `Basic ${encodedCredentials}`,
          },
        },
      )
      console.log(response.data.message)
      return response.data.message
    } catch (error) {
      console.error('Failed to fetch boarding passes:', error)
      return null
    }
  }

  const updateBoardingPassCounts = (boardingPasses) => {
    const counts = boardingPasses.reduce(
      (acc, pass) => {
        if (pass.workflow_state === 'Draft') {
          acc.pending++
        } else {
          acc.complete++
        }
        return acc
      },
      { pending: 0, complete: 0 },
    )
    setBoardingPassCounts(counts)
  }

  return children
}

export default DataFetcher
