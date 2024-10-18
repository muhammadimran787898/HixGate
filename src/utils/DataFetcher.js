import React, { useEffect, useCallback } from 'react'
import { useAtomValue, useSetAtom } from 'jotai'
import { useAtom } from 'jotai'
import axios from 'axios'
import { useGlobalData } from '@src/GlobalDataContext'
import { useTicketsFetcher } from '@src/components/CustomHooks/PaginatedTicketFetcher'

import {
  selectedOrganizationAtom,
  reloadOrganizationsAtom,
  currentTicketPageAtom,
} from '@src/components/atoms/Atoms'
import {
  currentUserEmailAtom,
  allTicketsAtom,
  loggedInUserDetailsAtom,
} from '@src/components/atoms/Atoms'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

export const DataFetcher = ({ children }) => {
  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)
  const selectedOrganization = useAtomValue(selectedOrganizationAtom)
  const reloadOrganization = useAtomValue(reloadOrganizationsAtom)
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [loggedInUserDetails, setLoggedInUserDetails] = useAtom(loggedInUserDetailsAtom)
  const { fetchAllTickets, pageSize } = useTicketsFetcher()
  const currentTicketPage = useAtomValue(currentTicketPageAtom)

  // Fetch organizations, boarding passes, and user details using useCallback to memoize the functions
  const fetchUserOrganizations = useCallback(async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.NEXT_PUBLIC_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user?email=${currentUserEmail}`,
        {
          headers: {
            Authorization: `Bearer ${await generateJWT()}`,
          },
        },
      )
      const organizations = response.data.message.result || []
      setUserOrganizations(organizations)
    } catch (error) {
      console.error('Failed to fetch organizations:', error)
    }
  }, [currentUserEmail, setUserOrganizations])

  const fetchBoardingPassesByUser = useCallback(async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.NEXT_PUBLIC_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-user-boarding-pass?email=${currentUserEmail}`,
        {
          headers: {
            Authorization: `Bearer ${await generateJWT()}`,
          },
        },
      )

      if (response.data.message) {
        setUserBoardingPasses(response.data.message)
        updateBoardingPassCounts(response.data.message)
      }
    } catch (error) {
      console.error('Failed to fetch boarding passes:', error)
    }
  }, [currentUserEmail, setUserBoardingPasses])

  const fetchCurrentUserDetails = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await axios.get(
        `${import.meta.env.NEXT_PUBLIC_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?email=${currentUserEmail}`,
        {
          headers: {
            Authorization: `Bearer ${await generateJWT()}`,
          },
        },
      )

      if (response.data.message.status === 'success') {
        setLoggedInUserDetails(response.data.message.data)
      }
    } catch (error) {
      console.error('Failed to fetch current user:', error)
    } finally {
      setIsLoading(false)
    }
  }, [currentUserEmail, setLoggedInUserDetails, setIsLoading])

  // Helper to update boarding pass counts
  const updateBoardingPassCounts = useCallback(
    (boardingPasses) => {
      const passes = Array.isArray(boardingPasses) ? boardingPasses : []
      const counts = passes.reduce(
        (acc, pass) => {
          if (pass.workflow_state === 'Draft') acc.pending++
          else acc.complete++
          return acc
        },
        { pending: 0, complete: 0 },
      )
      setBoardingPassCounts(counts)
    },
    [setBoardingPassCounts],
  )

  // Effect to manage the initial data fetch on dependency change
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      if (currentUserEmail) {
        await fetchUserOrganizations()
        await fetchBoardingPassesByUser()
        await fetchCurrentUserDetails()
      }
      setIsLoading(false)
    }
    fetchData()
  }, [
    currentUserEmail,
    fetchUserOrganizations,
    fetchBoardingPassesByUser,
    fetchCurrentUserDetails,
    setIsLoading,
  ])

  return children
}

// const DataFetcher = ({ children }) => {
//   const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
//     useGlobalData()
//   const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)
//   const selectedOrganization = useAtomValue(selectedOrganizationAtom)
//   const reloadOrganization = useAtomValue(reloadOrganizationsAtom)
//   const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
//   const [loggedInUserDetails, setLoggedInUserDetails] = useAtom(loggedInUserDetailsAtom)
//   const { fetchAllTickets, pageSize } = useTicketsFetcher()
//   const currentTicketPage = useAtomValue(currentTicketPageAtom)

//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true)
//       if (currentUserEmail) {
//         await fetchUserOrganizations()
//         await fetchBoardingPassesByUser()
//         await fetchCurrentUserDetails()
//       }
//       setIsLoading(false)
//     }
//     fetchData()
//   }, [
//     currentUserEmail,
//     setIsLoading,
//     setUserOrganizations,
//     setUserBoardingPasses,
//     setBoardingPassCounts,
//     selectedOrganization,
//     reloadOrganization,
//   ])

//   const fetchUserOrganizations = async () => {
//     try {
//       const response = await axios.get(
//         // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user`,
//         `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user?email=${currentUserEmail}`,
//         // { email: currentUserEmail },
//         {
//           headers: {
//             // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
//             // Authorization: `Basic ${encodedCredentials}`,
//             Authorization: `Bearer ${await generateJWT()}`,
//           },
//         },
//       )

//       // console.log(response)
//       // console.log('Fetch successful')
//       const organizations = response.data.message.result || []
//       // console.log(organizations)

//       setUserOrganizations(organizations)
//       // if (organizations.length > 0) {
//       //   // console.log('fetching user boarding passes')

//       //   await fetchAllBoardingPasses(organizations)
//       // }
//     } catch (error) {
//       console.error('Failed to fetch organizations:', error)
//       // Handle error (e.g., show toast notification)
//     }
//   }

//   const fetchBoardingPassesByUser = async () => {
//     try {
//       const response = await axios.get(
//         // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_user_boarding_pass`,
//         `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-user-boarding-pass?email=${currentUserEmail}`,
//         // { email: currentUserEmail },
//         {
//           headers: {
//             // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
//             // Authorization: `Basic ${encodedCredentials}`,
//             Authorization: `Bearer ${await generateJWT()}`,
//           },
//         },
//       )

//       // console.log(response.data.message)
//       if (response.status) {
//       } else {
//       }
//       // console.log('Fetch successful')

//       if (response.data.message) {
//         setUserBoardingPasses(response.data.message)
//         updateBoardingPassCounts(response.data.message.length)
//       }
//     } catch (error) {
//       console.error('Failed to fetch boarding passes:', error)
//       // Handle error (e.g., show toast notification)
//     }
//   }

//   const updateBoardingPassCounts = (boardingPasses) => {
//     const passes = Array.isArray(boardingPasses) ? boardingPasses : []
//     const counts = passes?.reduce(
//       (acc, pass) => {
//         if (pass.workflow_state === 'Draft') {
//           acc.pending++
//         } else {
//           acc.complete++
//         }
//         return acc
//       },
//       { pending: 0, complete: 0 },
//     )
//     setBoardingPassCounts(counts)
//   }

//   const fetchCurrentUserDetails = async (formData) => {
//     try {
//       setIsLoading(true)
//       const response = await axios.get(
//         `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?email=${currentUserEmail}`,
//         {
//           headers: {
//             // Authorization: `Basic ${encodedCredentials}`,
//             Authorization: `Bearer ${await generateJWT()}`,
//           },
//         },
//       )
//       // console.log('Fetched user data:', response)
//       if (response.data.message.status == 'error') {
//         console.error('This user does not exist')
//       }

//       if (response.data.message.status === 'success') {
//         setLoggedInUserDetails(response.data.message.data)
//       }
//     } catch (error) {
//       console.error('Failed to fetch current user:', error)
//       return null
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return children
// }

export default DataFetcher

// const fetchAllBoardingPasses = async (organizations) => {
//   const allBoardingPasses = []
//   // console.log(allBoardingPasses)
//   for (const org of organizations) {
//     try {
//       const passes = await fetchBoardingPassesByOrganization(org.organization_name)
//       if (!passes.error) {
//         // console.log(passes)
//         if (passes) {
//           const orgBoardingPasses = passes?.map((pass) => ({
//             ...pass,
//             organization: org.organization_name,
//           }))
//           allBoardingPasses.push(...orgBoardingPasses)
//         }
//         // console.log(allBoardingPasses)
//       }
//     } catch (error) {
//       console.error(`Error fetching boarding passes for ${org.organization_name}:`, error)
//     }
//   }
//   // setUserBoardingPasses(allBoardingPasses)
//   updateBoardingPassCounts(allBoardingPasses)
// }

// const fetchAllTicketsWithoutPagination = async () => {
//   try {
//     const response = await axios.get(
//       `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket?fields=[%22*%22]`,
//       {
//         headers: {
//           Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
//         },
//       },
//     )
//     // console.log(response)
//     setAllTickets(response.data.data.slice(1) || [])
//     return response.data.data
//   } catch (error) {
//     console.error('Failed to fetch boarding passes:', error)
//     return null
//   }
// }

// const fetchBoardingPassesByOrganization = async (organizationName) => {
//   try {
//     const encodedOrganization = encodeURIComponent(organizationName)
//     const response = await axios.get(
//       `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-boarding-pass?organization=${encodedOrganization}`,
//       {
//         headers: {
//           Authorization: `Basic ${encodedCredentials}`,
//         },
//       },
//     )
//     // console.log(response)
//     return response.data.message
//   } catch (error) {
//     console.error('Failed to fetch boarding passes:', error)
//     return null
//   }
// }
