import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardHeader,
  CCardBody,
  CButton,
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CRow,
  CCol,
} from '@coreui/react'
import { Rocket, Key, Code, Server, Zap, Copy } from 'lucide-react'

import axios from 'axios'

// import { CiBuildingSkyscraper, CiShield, CiCircleCheck, CiRocket } from 'react-icons/ci'
import {
  cilDescription,
  cilSpreadsheet,
  cilApps,
  cilSettings,
  cilContact,
  cilShieldAlt,
  cilChart,
  cilCheck,
  cilClock,
  cilBuilding,
  cilArrowTop,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import BuildingBlue from '@src/assets/images/Featured icon.svg'
import BuildingGreen from '@src/assets/images/Featured icon (1).svg'
import Pending from '@src/assets/images/Featured icon (2).svg'
import Authorization from '@src/assets/images/Featured icon (3).svg'
import { globalOrganizationsAtom, globalUserBoardingPassesAtom } from '@src/components/atoms/Atoms'

import { getCookie } from '@src/components/Cookies'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'
import { useAtom } from 'jotai'
import QuickStartGuide from '@src/components/QuickStartGuide'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const Dashboard = () => {
  const [userOrganizations, setUserOrganizations] = useAtom(globalOrganizationsAtom)
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const currentUserEmail = getCookie('loggedInUserEmail')
  const [boardingPassCounts, setBoardingPassCounts] = useState({ pending: 0, complete: 0 })
  const [showCredentials, setShowCredentials] = useState(false)

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You might want to show a toast notification here
  }

  console.log(userBoardingPasses[0])

  const updateBoardingPassCounts = (userBoardingPasses) => {
    const counts = userBoardingPasses.reduce(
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

  const stats = {
    organizations: 0,
    certifiedSystems: 0,
    pendingRequests: 0,
    completeRequests: 0,
  }

  const iconStyles = {
    // color: '#176BB1',
    color: '#ffffff',
  }

  // useEffect(() => {
  //   fetchUserOrganizations()
  // }, [currentUserEmail])

  // const fetchUserOrganizations = async () => {
  //   try {
  //     const response = await axios.post(
  //       `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user`,
  //       // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user`,
  //       {
  //         email: currentUserEmail,
  //       },
  //       {
  //         headers: {
  //           Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
  //           // Authorization: `Basic ${encodedCredentials}`,
  //         },
  //       },
  //     )

  //     // console.log(response.data.message.result)
  //     setUserOrganizations(response.data.message.result)

  //     if (response.data.message.status) {
  //       console.log(response.data.message.error)
  //     } else {
  //       // console.log(response.data.message)
  //       // setOrganizations(response.data.message.result)
  //     }
  //   } catch (error) {
  //     console.error('Failed to fetch organizations:', error)
  //     // const errorMessage = extractUserError(error)
  //     toastNotification(errorMessage, 'error')
  //   } finally {
  //     // setIsLoading(false)
  //   }
  // }

  // useEffect(() => {
  //   const fetchAllBoardingPasses = async () => {
  //     if (userOrganizations & (userOrganizations.length > 0)) {
  //       const allBoardingPasses = []

  //       for (const org of userOrganizations) {
  //         try {
  //           const result = await fetchBoardingPassesByOrganization(org.organization_name)

  //           if (result) {
  //             const orgBoardingPasses = result?.map((pass) => ({
  //               ...pass,
  //               organization: org.organization_name,
  //             }))
  //             allBoardingPasses.push(...orgBoardingPasses)
  //           } else {
  //             console.warn(`No valid data for ${org.organization_name}`)
  //           }
  //         } catch (error) {
  //           console.error(`Error fetching boarding passes for ${org.organization_name}:`, error)
  //         }
  //       }

  //       // console.log('All boarding passes:', allBoardingPasses)
  //       setUserBoardingPasses(allBoardingPasses)
  //       updateBoardingPassCounts(allBoardingPasses)
  //     }
  //   }

  //   fetchAllBoardingPasses()
  // }, [userOrganizations])

  // const fetchBoardingPassesByOrganization = async (organizationName) => {
  //   try {
  //     const encodedOrganization = encodeURIComponent(organizationName)

  //     const response = await axios.get(
  //       // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facility_boarding_passes?organization=${encodedOrganization}`,
  //       `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-boarding-pass?organization=${encodedOrganization}`,

  //       {
  //         headers: {
  //           // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
  //           Authorization: `Basic ${encodedCredentials}`,
  //         },
  //       },
  //     )
  //     return response.data.message
  //   } catch (error) {
  //     console.error('Failed to fetch boarding passes:', error)
  //   } finally {
  //   }
  // }

  return (
    <div className="px-4 max-h-screen">
      {/* Analytics Section */}
      <CRow>
        {[
          {
            title: 'Onboarded Organizations',
            value: userOrganizations?.length,
            // value: 0,
            icon: BuildingBlue,
            color: 'bg-[#176BB1]',
          },
          {
            title: 'Certified Systems',
            value: stats.certifiedSystems,
            icon: BuildingGreen,
            color: 'bg-green-500',
          },
          {
            title: 'Pending Requests',
            value: boardingPassCounts.pending,
            icon: Pending,
            color: 'bg-yellow-500',
          },
          {
            title: 'Authorized Requests',
            value: boardingPassCounts.complete,
            icon: Authorization,
            color: 'bg-purple-500',
          },
        ].map((item, index) => (
          <CCol sm={6} lg={3} key={index}>
            <CCard className="h-auto shadow-sm mb-1">
              <CCardBody className="d-flex flex-column">
                <CRow className="align-items-center mb-1">
                  <CCol xs="auto">
                    <div className="bg-light-blue rounded-circle p-1 d-flex align-items-center justify-content-center">
                      <img src={item.icon} alt="BuildingBlue" />
                    </div>
                  </CCol>
                  <CCol>
                    <h4 className="mb-0 text-xl">{item.title}</h4>
                  </CCol>
                </CRow>
                <h4 className="text-md display-4 fw-bold mb-3">{item.value}</h4>
                <div className="">
                  <span className="text-success fw-bold">
                    <CIcon icon={cilArrowTop} size="sm" /> 0%
                  </span>
                  <span className="text-muted ms-2">vs last month</span>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>

      <QuickStartGuide />
    </div>
  )
}

export default Dashboard

{
  /* Get Started Section */
}
{
  /* <CCard className="mt-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CCardHeader className="bg-[#176BB1] text-white">
          <h2 className="text-xl font-semibold">Get Started</h2>
        </CCardHeader>
        <CCardBody className="p-6">
          <div className="flex items-center mb-4">
            <h3 className="text-lg font-semibold">Quick Start Guide</h3>
          </div>
          <p className="mb-4">
            Welcome to your developer dashboard! Follow these steps to get started with our
            platform:
          </p>
          <ol className="list-decimal pl-6 mb-4">
            <li className="mb-2">Set up your organization profile</li>
            <li className="mb-2">Create your first system</li>
            <li className="mb-2">Request credentials for your system</li>
            <li className="mb-2">Start integrating with our APIs</li>
          </ol>
          <CButton
            color="primary"
            className="mt-2 bg-[#176BB1] items-center text-center hover:bg-[#0e4d80] transition-colors duration-300"
            href="/boarding-pass-applications"
            style={{ backgroundColor: '#176BB1' }}
          >
            Get Started
          </CButton>
        </CCardBody>
      </CCard> */
}
