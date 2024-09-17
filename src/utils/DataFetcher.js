import React, { useEffect } from 'react'
import { useAtomValue } from 'jotai'
import { useAtom } from 'jotai'
import axios from 'axios'
import { useGlobalData } from '@src/GlobalDataContext'
import { getCookie } from '@src/components/Cookies'
import { selectedOrganizationAtom, reloadOrganizationsAtom } from '@src/components/atoms/Atoms'
import { currentUserEmailAtom } from '@src/components/atoms/Atoms'
const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const DataFetcher = ({ children }) => {
  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)
  const selectedOrganization = useAtomValue(selectedOrganizationAtom)
  const reloadOrganization = useAtomValue(reloadOrganizationsAtom)

  // console.log(currentUserEmail)

  useEffect(() => {
    // console.log('fetching user organizations')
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
    selectedOrganization,
    reloadOrganization,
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

      // console.log(response)
      // console.log('Fetch successful')
      const organizations = response.data.message.result || []
      // console.log(organizations)

      setUserOrganizations(organizations)
      if (organizations.length > 0) {
        // console.log('fetching user boarding passes')

        await fetchAllBoardingPasses(organizations)
      }
    } catch (error) {
      console.error('Failed to fetch organizations:', error)
      // Handle error (e.g., show toast notification)
    }
  }

  const fetchAllBoardingPasses = async (organizations) => {
    const sampleBoardingPass = {
      name: 'DHABP00004',
      creation: '2024-09-17 03:16:26.900872',
      modified: '2024-09-17 03:16:26.900872',
      modified_by: 'api@castle.com',
      owner: 'api@castle.com',
      docstatus: 0,
      idx: 0,
      organization: 'MOI TEACHING AND REFERRAL HOSPITAL',
      system_name: 'Tiberbu HMIS',
      base_url: 'example.com',
      authorization_type: 'P',
      validate_url: 'example.com',
      callback_url: 'example.com',
      package: 'Kenya Digital Health Superhighway',
      interoperability_layer: '',
      public_key: 'PUBLIC KEY',
      private_key: 'PUBLIC CERTIFICATE',
      client_id: '',
      client_secret: '',
      username: '9B2QTEP6WFV1bpAuVIs',
      password: '9B2QTEP6WFV1bpAuVIs',
      amended_from: '',
      hie_developer: 'fredmainahk@gmail.com',
      _user_tags: '',
      _comments: '',
      _assign: '',
      _liked_by: '',
      workflow_state: 'pending',
      pass_id: 'DHABP00004',
      products: [],
    }
    const allBoardingPasses = []
    // console.log(allBoardingPasses)
    for (const org of organizations) {
      try {
        const passes = await fetchBoardingPassesByOrganization(org.organization_name)
        if (!passes.error) {
          // console.log(passes)
          if (passes) {
            const orgBoardingPasses = passes?.map((pass) => ({
              ...pass,
              organization: org.organization_name,
            }))
            allBoardingPasses.push(...orgBoardingPasses)
          }
          // console.log(allBoardingPasses)
        }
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
      // console.log(response)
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
