import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilInfo } from '@coreui/icons'
import axios from 'axios'
import { useAtom } from 'jotai'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CModal,
  CModalBody,
  CModalHeader,
  CSpinner,
  CAlert,
} from '@coreui/react'
import { toastNotification } from '../../../utils/ToastNotifications'
import RequestCredentialsForm from '../../../components/CredentialsRequestForm'
import { cardsData } from '../../../dummyData/dummyData'
import { decryptRSA } from '@src/utils/Decrypt'
import {
  globalUserBoardingPassesAtom,
  globalOrganizationsAtom,
  selectedOrganizationAtom,
} from '@src/components/atoms/Atoms'
import { generateJWT } from '@src/utils/JWTGenerator'
import BoardingPassListView from '@src/components/BoardingPassList/BoardingPassListView'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const BoardingPass = () => {
  const [showCredentials, setShowCredentials] = useState({})
  const [decryptedPasswords, setDecryptedPasswords] = useState({})
  const [selectedCard, setSelectedCard] = useState(null)
  const [filteredCards, setFilteredCards] = useState([])
  const [accessTypeFilter, setAccessTypeFilter] = useState('')
  const [organizationFilter, setOrganizationFilter] = useState('')
  const [passIdFilter, setPassIdFilter] = useState('')
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [selectedOrganization, setSelectedOrganization] = useAtom(selectedOrganizationAtom)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [showPrerequisitesChecklist, setShowPrerequisitesChecklist] = useState(false)
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [userOrganizations, setUserOrganizations] = useAtom(globalOrganizationsAtom)
  const [newCredsIsLoading, setNewCredsIsLoading] = useState(false)
  const [systems, setSystems] = useState([])

  // console.log(userBoardingPasses)

  const uniqueOrganizations = Array.isArray(userOrganizations)
    ? [...new Set(userOrganizations?.map((org) => org.organization_name))]
    : []
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    setIsLoading(true)
    setFilteredCards(userBoardingPasses)
    setIsLoading(false)
  }, [userBoardingPasses])

  useEffect(() => {
    if (userBoardingPasses.length > 0) {
      // setIsLoading(true)
      if (Array.isArray(userBoardingPasses)) {
        // console.log(accessTypeFilter)
        const filtered = userBoardingPasses?.filter(
          (pass) =>
            (accessTypeFilter === '' || pass.authorization_type === accessTypeFilter) &&
            (organizationFilter === '' ||
              pass.organization.toLowerCase().includes(organizationFilter.toLowerCase())) &&
            (passIdFilter === '' ||
              pass.pass_id.toLowerCase().includes(passIdFilter.toLowerCase())) &&
            (!selectedOrg || pass.organization === selectedOrg.organization_name),
        )
        setFilteredCards(filtered)
      } else {
        setFilteredCards([])
      }
      // setIsLoading(false)
    } else {
    }
    // setIsLoading(false)
  }, [accessTypeFilter, organizationFilter, passIdFilter, selectedOrg, userBoardingPasses])

  const handleRequestNewAuth = () => {
    setNewCredsIsLoading(true)
    fetchSystems().then(() => {
      setNewCredsIsLoading(false)
      setShowRequestForm(true)
    })

    // setShowPrerequisitesChecklist(true)
  }

  const handleCloseRequestForm = () => {
    setShowRequestForm(false)
  }

  const handleClosePrerequisitesForm = () => {
    setShowPrerequisitesChecklist(false)
  }

  const handleSubmitCredentials = async (data) => {
    try {
      const response = await new Promise((resolve) =>
        setTimeout(
          () =>
            resolve({
              status: 200,
              data: {
                apiKey: 'new_api_key_123',
                apiSecret: 'new_api_secret_456',
              },
            }),
          1000,
        ),
      )

      // console.log('API Response:', response)

      if (response.status === 200) {
        toastNotification('New credentials generated successfully!', 'success')
        setShowRequestForm(false)
        // Here you might want to update your cardsData with the new credentials
      } else {
        toastNotification('Failed to generate new credentials', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      toastNotification('An error occurred', 'error')
    }
  }

  const buttonStyles = {
    backgroundColor: '#176BB1',
    borderColor: '#176BB1',
    color: 'white',
  }

  const handleCloseModal = () => {
    setSelectedCard(null)
  }

  const getCardBackgroundColor = (cardClass) => {
    if (cardClass === 'U') return 'bg-gray-200 dark:bg-gray-600 text-white'
    if (cardClass === 'P') return 'bg-green-500'
    return 'bg-white dark:bg-gray-700'
  }

  const fetchSystems = async () => {
    try {
      const response = await axios.get(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_systems`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-systems`,
        {
          headers: {
            // Authorization: `token ${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_SECRET}`,
            // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            // Authorization: `token ${import.meta.env.VITE_LOCAL_HIECASTLE_KEY}:${import.meta.env.VITE_LOCAL_HIECASTLE_SECRET}`,
            Authorization: `Bearer ${await generateJWT()}`,
          },
        },
      )

      // console.log(response.data.message)

      if (response.data.message) {
        setSystems(response.data.message)
      }
    } catch (error) {
      console.error('Failed to fetch systems:', error)
    }
  }

  const [organization, setOrganization] = useState('Michelle Hospital')

  const encodedOrganization = encodeURIComponent(organization)

  // useEffect(() => {
  //   fetchUserOrganizations()
  // }, [showRequestForm])

  return (
    <>
      {showInfoAlert && (
        <CAlert
          color="info"
          variant="outline"
          className="d-flex align-items-center mb-1 position-relative bg-blue-200 b-l-4 border-blue-400"
          onClick={() => setShowInfoAlert(false)}
        >
          <CIcon icon={cilInfo} className="flex-shrink-0 me-3" width={24} height={24} />
          <div className="fs-6">
            Here, you can request authorization credentials to access specific products within the
            Health Information Exchange (HIE) and integrate your systems with it.
          </div>
        </CAlert>
      )}
      <CCard className="mb-4 ">
        <CCardHeader className="flex items-center justify-between">
          <div className="flex items-center">
            <strong className="text-lg"> Credentials</strong>
            {!showInfoAlert && (
              <CIcon
                icon={cilInfo}
                className="ms-2 text-xl cursor-pointer text-blue-200" // Adjust size and margin
                onClick={() => setShowInfoAlert(true)}
              />
            )}
          </div>
          <div className="text-white">
            {selectedOrg ? (
              <button
                className="ml-3 px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
                onClick={() => setSelectedOrg(null)}
              >
                Back
              </button>
            ) : // <button
            //   className="ml-3 px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
            //   onClick={() => navigate('/facility-onboarding')}
            // >
            //   Onboard Facility
            // </button>
            null}

            <div className="flex">
              <button
                className="ml-3 px-2 py-2 w-full min-w-[300px] bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
                onClick={handleRequestNewAuth}
              >
                {newCredsIsLoading ? (
                  <CSpinner
                    size="sm"
                    variant="grow"
                    style={{ width: '1.5rem', height: '1.5rem' }}
                  />
                ) : (
                  ' New Credentials'
                )}
              </button>
            </div>
          </div>
        </CCardHeader>
        {/* <BoardingPassDetailView pass={selectedBoardingPass} /> */}

        <CCardBody className="">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64">
              <CSpinner
                size="sm"
                variant="grow"
                className="mb-3"
                style={{ width: '1.5rem', height: '1.5rem' }}
              />
              <p className="text-md font-semibold">Loading Data...</p>
            </div>
          ) : (
            <BoardingPassListView
              boardingPasses={userBoardingPasses}
              onSelectPass={(pass) => {
                // Handle selecting a pass, e.g., show details, update state, etc.
              }}
            />
          )}
        </CCardBody>

        {/* Existing Card Details Modal */}
        <CModal
          visible={selectedCard !== null}
          onClose={handleCloseModal}
          size="lg"
          alignment="center"
          //
        >
          <CModalHeader
            closeButton
            className={`${getCardBackgroundColor(selectedCard?.authorization_type)} text-white text-lg font-semibold`}
            style={{ color: 'white' }}
          >
            {selectedCard?.organization} Details
          </CModalHeader>
          <CModalBody
            className={`${getCardBackgroundColor(selectedCard?.authorization_type)} dark:text-white`}
          >
            {selectedCard &&
              (selectedCard.docstatus !== 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p>
                      <strong>Entity Name:</strong> {selectedCard.organization}
                    </p>
                    <p>
                      <strong>Authorized Application:</strong> {selectedCard.system_name}
                    </p>
                    <p>
                      <strong>Authorization Type:</strong>{' '}
                      {selectedCard.authorization_type === 'U'
                        ? 'UAT'
                        : selectedCard.authorization_type === 'P'
                          ? 'PROD'
                          : selectedCard.authorization_type}
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>Gateway:</strong> {selectedCard.package}
                    </p>
                    <p>
                      <strong>Products:</strong>
                      {selectedCard?.products?.map((product, index) => (
                        <span
                          key={index}
                          className="bg-gray-200 dark:bg-gray-600 p-1 m-1 rounded-lg text-sm"
                        >
                          {product}
                        </span>
                      ))}
                    </p>
                    <p>
                      <strong>Date Created:</strong> {selectedCard.creation}
                    </p>
                  </div>
                </div>
              ) : (
                // <p className="mt-2 text-md text-gray-100">
                //   {`Your request is currently under review with a status of ${selectedCard.workflow_state}. You will be notified via SMS once it is
                //   approved. Afterwhich you will obtain credentials that you can use to obtain a token for to authorize your requests.`}
                // </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p>
                      <strong>Entity Name:</strong> {selectedCard.organization}
                    </p>
                    <p>
                      <strong>Authorized Application:</strong> {selectedCard.system_name}
                    </p>
                    <p>
                      <strong>Authorization Type:</strong>{' '}
                      {selectedCard.authorization_type === 'U'
                        ? 'UAT'
                        : selectedCard.authorization_type === 'P'
                          ? 'PROD'
                          : selectedCard.authorization_type}
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>Airline:</strong> {selectedCard.package}
                    </p>
                    <p>
                      <strong>Products:</strong>
                      {selectedCard.products.map((product, index) => (
                        <span
                          key={index}
                          className="bg-gray-200 dark:bg-gray-600 p-1 m-1 rounded-lg text-sm"
                        >
                          {product}
                        </span>
                      ))}
                    </p>
                    <p>
                      <strong>Date Created:</strong> {selectedCard.creation}
                    </p>
                  </div>
                </div>
              ))}
          </CModalBody>
        </CModal>

        {/* New Request Credentials Modal */}
        <CModal
          visible={showRequestForm}
          onClose={handleCloseRequestForm}
          size="xl"
          alignment="center"
        >
          <CModalHeader closeButton className="font-bold">
            Request New Credentials
          </CModalHeader>
          <CModalBody className=" ">
            <RequestCredentialsForm
              systems={systems || []}
              organizations={uniqueOrganizations}
              cardsData={cardsData}
              onSubmit={handleSubmitCredentials}
              setShowRequestForm={handleCloseRequestForm}
              showRequestForm={showRequestForm}
            />
          </CModalBody>
        </CModal>

        {/* Prerequisites Checklist Modal */}
        <CModal
          visible={showPrerequisitesChecklist}
          onClose={handleClosePrerequisitesForm}
          size="xl"
          alignment="center"
        >
          <CModalHeader closeButton className="font-bold text-xl">
            System Certification Checklist
          </CModalHeader>
          <CModalBody className=" ">
            {/* <PrerequisitesChecklist handleNextModal={handleNextModal} /> */}
            {/* <AuthRequestStepper handleNextModal={handleNextModal} /> */}
            <RequestCredentialsForm
              organizations={uniqueOrganizations}
              cardsData={cardsData}
              onSubmit={handleSubmitCredentials}
              setShowRequestForm={setShowRequestForm}
              showRequestForm={showRequestForm}
            />
          </CModalBody>
        </CModal>
      </CCard>
    </>
  )
}

export default BoardingPass
