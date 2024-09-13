import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import {
  cilCopy,
  cilArrowRight,
  cilFlightTakeoff,
  cilLibraryAdd,
  cilArrowCircleRight,
  cilInfo,
  cilBriefcase,
} from '@coreui/icons'
import { RxEyeOpen } from 'react-icons/rx'
import { GoEyeClosed } from 'react-icons/go'
import axios from 'axios'
import { useSetAtom } from 'jotai'
import { useFrappeGetDocList } from 'frappe-react-sdk'
import { extractUserError } from '@src/utils/ExractErrors'
import {
  CCard,
  CCardBody,
  CFormSelect,
  CFormInput,
  CCardHeader,
  CModal,
  CModalBody,
  CModalHeader,
  CButton,
  CSpinner,
  CAlert,
} from '@coreui/react'
import { toastNotification } from '../../../utils/ToastNotifications'
import RequestCredentialsForm from '../../../components/CredentialsRequestForm'
import { cardsData } from '../../../dummyData/dummyData'
import { boardingPassesAtom, isLoadingAtom } from '@src/atoms'
import { useAtomValue } from 'jotai'
import { decryptRSA } from '@src/utils/Decrypt'
import { getCookie } from '@src/components/Cookies'
import PrerequisitesChecklist from '@src/components/PrerequisitesChecklist'
import AuthRequestStepper from '@src/components/AuthRequestStepper'
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'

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
  const [organizations, setOrganizations] = useState([])
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [showPrerequisitesChecklist, setShowPrerequisitesChecklist] = useState(false)
  const boardingPasses = useAtomValue(boardingPassesAtom)
  const [showInfoAlert, setShowInfoAlert] = useState(true)

  const uniqueOrganizations = Array.isArray(organizations)
    ? [...new Set(organizations.map((org) => org.organization_name))]
    : []
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setFilteredCards(boardingPasses)
  }, [boardingPasses])

  useEffect(() => {
    if (Array.isArray(boardingPasses)) {
      const filtered = boardingPasses.filter(
        (pass) =>
          (accessTypeFilter === '' || pass.authorization_type === accessTypeFilter) &&
          (organizationFilter === '' ||
            pass.organization.toLowerCase().includes(organizationFilter.toLowerCase())) &&
          (passIdFilter === '' || pass.pass_id.toLowerCase().includes(passIdFilter.toLowerCase())),
      )
      setFilteredCards(filtered)
    } else {
      setFilteredCards([])
    }
  }, [accessTypeFilter, organizationFilter, passIdFilter, boardingPasses])

  const handleRequestNewAuth = () => {
    setShowRequestForm(true)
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
  const handleViewMore = (card) => {
    setSelectedCard(card)
  }

  const handleCloseModal = () => {
    setSelectedCard(null)
  }

  const handleShowCredentials = async (index) => {
    setShowCredentials((prevState) => {
      const newState = { ...prevState, [index]: !prevState[index] }
      return newState
    })

    // If we're showing credentials and haven't decrypted this password yet
    if (!showCredentials[index] && !decryptedPasswords[index]) {
      const encryptedPassword = approvedCards[index].password
      try {
        const decryptedPassword = await decryptRSA(encryptedPassword)
        if (decryptedPassword) {
          setDecryptedPasswords((prev) => ({ ...prev, [index]: decryptedPassword }))
        } else {
          throw new Error('Decryption failed')
        }
      } catch (error) {
        console.error('Failed to decrypt password:', error)
        toastNotification('Failed to decrypt password', 'error')
        // Optionally, you might want to hide the credentials again if decryption fails
        setShowCredentials((prev) => ({ ...prev, [index]: false }))
      }
    }
  }

  const getCardBackgroundColor = (cardClass) => {
    if (cardClass === 'U') return 'bg-gray-200 dark:bg-gray-600 text-white'
    if (cardClass === 'P') return 'bg-green-500'
    return 'bg-white dark:bg-gray-700'
  }

  const setBoardingPasses = useSetAtom(boardingPassesAtom)
  const [organization, setOrganization] = useState('Michelle Hospital')

  const encodedOrganization = encodeURIComponent(organization)

  const fetchBoardingPassesByOrganization = async (organizationName) => {
    try {
      setIsLoading(true)
      const encodedOrganization = encodeURIComponent(organizationName)

      const response = await axios.get(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facility_boarding_passes?organization=${encodedOrganization}`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-boarding-pass?organization=${encodedOrganization}`,

        {
          headers: {
            // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            Authorization: `Basic ${encodedCredentials}`,
          },
        },
      )

      setBoardingPasses(response.data.message)
      console.log(response)
      // toastNotification('Boarding passes fetched successfully', 'success')
    } catch (error) {
      console.error('Failed to fetch boarding passes:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserOrganizations = async () => {
    // axios.defaults.withCredentials = true
    const currentUserEmail = getCookie('loggedInUserEmail')
    try {
      setIsLoading(true)
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user`,
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-facilities-by-user`,
        {
          email: currentUserEmail,
        },
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            // Authorization: `Basic ${encodedCredentials}`,
          },
        },
      )

      if (response.data.message.status) {
        // console.log(response.data.message.error)
      } else {
        // console.log(response.data.message)
        setOrganizations(response.data.message.result)
      }
    } catch (error) {
      console.error('Failed to fetch organizations:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const selectedOrganizationHandler = (org) => {
    setSelectedOrg(org)
    fetchBoardingPassesByOrganization(org.organization_name)
  }

  const OrganizationCard = ({ organization, onSelect }) => {
    return (
      <div
        className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:scale-105 transform cursor-pointer"
        onClick={() => onSelect(organization)}
      >
        <div>
          <h2 className="text-xl font-bold text-[#176BB1] mb-2 truncate">
            {organization.organization_name}
          </h2>
          <p className="text-gray-700 mb-0">
            <span className="font-medium">Industry:</span> {organization.industry}
          </p>
        </div>
        <div className="mt-0 bg-[#176BB1] rounded-md text-center">
          <p className="text-white font-semibold text-sm py-2">
            Facility Code: {organization.master_facility_code_number}
          </p>
        </div>
      </div>
    )
  }

  const OrganizationsRows = ({ organizations, onSelectOrganization }) => {
    return (
      <CTable hover responsive className="shadow-sm">
        <CTableHead>
          <CTableRow className="bg-light">
            <CTableHeaderCell scope="col">Organization Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Industry</CTableHeaderCell>
            <CTableHeaderCell scope="col">Facility Code</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {organizations?.map((org, index) => (
            <CTableRow
              key={index}
              onClick={() => onSelectOrganization(org)}
              className="cursor-pointer transition-all duration-300 hover:bg-gray-100"
            >
              <CTableDataCell>
                <span className="font-bold text-[#176BB1]">{org.organization_name}</span>
              </CTableDataCell>
              <CTableDataCell>{org.industry}</CTableDataCell>
              <CTableDataCell>
                <span className="bg-[#176BB1] text-white px-2 py-1 rounded-md text-sm">
                  {org.master_facility_code_number}
                </span>
              </CTableDataCell>
            </CTableRow>
          ))}
        </CTableBody>
      </CTable>
    )
  }

  useEffect(() => {
    fetchUserOrganizations()
  }, [showRequestForm])

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'draft':
        return 'text-yellow-700 bg-yellow-100'
      case 'pending':
        return 'text-orange-500 bg-orange-200'
      case 'approved':
        return 'text-green-700 bg-green-100'
      case 'cancelled':
        return 'text-red-700 bg-red-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  const getStatusColorClasses = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-600'
      case 'rejected':
        return 'bg-red-100 text-red-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const pendingCards = filteredCards
    .filter((card) => ['pending', 'draft'].includes(card.workflow_state?.toLowerCase()))
    .reverse()

  const approvedCards = filteredCards
    .filter((card) => !['pending', 'draft'].includes(card.workflow_state?.toLowerCase()))
    .reverse()

  const BoardingPassesList = () => {
    return (
      <>
        {/* FILTERS */}
        <div className="mx-0 grid grid-cols-1 md:grid-cols-3 gap-4 ">
          <CFormSelect
            value={accessTypeFilter}
            onChange={(e) => setAccessTypeFilter(e.target.value)}
            options={[
              { label: 'All Classes', value: '' },
              { label: 'UAT', value: 'U' },
              { label: 'PROD', value: 'P' },
            ]}
          />
          <CFormSelect
            value={organizationFilter}
            onChange={(e) => {
              setOrganizationFilter(e.target.value)
              if (e.target.value) {
                fetchBoardingPassesByOrganization(e.target.value)
              }
            }}
            options={[
              { label: 'Select a Facility', value: '' },
              ...uniqueOrganizations.map((entity) => ({ label: entity, value: entity })),
            ]}
          />
          <CFormInput
            type="text"
            placeholder="Filter by Pass ID"
            value={passIdFilter}
            onChange={(e) => setPassIdFilter(e.target.value)}
          />
        </div>

        {/* APPROVAL PENDING */}
        <div className="mb-2">
          <div className="overflow-x-auto">
            <h2 className="text-lg mb-1 ml-2 mt-2 text-[#176BB1]">PENDING</h2>

            <div className="flex space-x-4 px-1 py-0">
              {pendingCards.length === 0 && approvedCards.length === 0 ? (
                <>
                  <div className="w-full text-center py-0 rounded-lg shadow-inner">
                    <CCardBody
                      className=" text-center py-4 flex flex-col justify-center items-center cursor-pointer"
                      onClick={handleRequestNewAuth}
                    >
                      <CIcon icon={cilLibraryAdd} height={40} color="white" className="mb-3" />
                      <p className="text-xl font-semibold text-gray-600">Request New Auth</p>
                      <p className="text-md text-gray-500 mt-1">
                        Click here to make a new Authorization request
                      </p>
                    </CCardBody>
                  </div>
                </>
              ) : (
                <>
                  {pendingCards.map((card, index) => (
                    <CCard key={index} className="w-60 my-3 border rounded-lg">
                      <div className="bg-white py-2 px-3 text-center text-sm font-semibold flex items-center justify-center">
                        <div
                          className={`
inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
${getStatusStyle(card.workflow_state)}
`}
                        >
                          <span
                            className="w-2 h-2 mr-1.5 rounded-full"
                            style={{ backgroundColor: 'currentColor' }}
                          ></span>
                          {card.workflow_state?.toUpperCase()}
                        </div>
                      </div>
                      <CCardBody
                        className={`text-center p-4 dark:text-white ${getCardBackgroundColor(card.authorization_type)}`}
                      >
                        <CIcon
                          icon={cilFlightTakeoff}
                          height={30}
                          className="text-white dark:text-blue-400"
                        />
                        <h5 className="text-xl font-bold mb-2 text-white dark:text-blue-400">
                          {card.organization}
                        </h5>
                        <div className="flex justify-around items-center">
                          <div>
                            <p className="text-lg text-gray-600 dark:text-white">Pass ID</p>
                            <p className="text-lg font-semibold text-white">{card.pass_id}</p>
                          </div>
                          <CIcon
                            icon={cilArrowCircleRight}
                            height={30}
                            style={{ color: 'white' }}
                          />
                          <div>
                            <p className="text-lg text-gray-600 dark:text-white">Class</p>
                            <p className="text-lg font-semibold text-white">
                              {card.authorization_type === 'U'
                                ? 'UAT'
                                : card.authorization_type === 'P'
                                  ? 'PROD'
                                  : card.authorization_type}
                            </p>
                          </div>
                        </div>

                        {card.docstatus === 1 ? (
                          <div className="mb-0 text-white">
                            <p>
                              <strong>Username:</strong>{' '}
                              {showCredentials[index]
                                ? card.username
                                : card.username?.substring(0, 3) + '...'}
                              <CopyToClipboard text={card.username}>
                                <CIcon
                                  icon={cilCopy}
                                  height={15}
                                  className="cursor-pointer ml-2"
                                  onClick={() =>
                                    toastNotification(
                                      'Successfully copied to clipboard!',
                                      'success',
                                    )
                                  }
                                />
                              </CopyToClipboard>
                            </p>
                            <p>
                              <strong>Password:</strong>{' '}
                              {showCredentials[index]
                                ? decryptedPasswords[index] || 'Decrypting...'
                                : card.password?.substring(0, 3) + '...'}
                              {showCredentials[index] && decryptedPasswords[index] && (
                                <CopyToClipboard text={decryptedPasswords[index]}>
                                  <CIcon
                                    icon={cilCopy}
                                    height={15}
                                    className="cursor-pointer ml-2"
                                    onClick={() =>
                                      toastNotification(
                                        'Successfully copied to clipboard!',
                                        'success',
                                      )
                                    }
                                  />
                                </CopyToClipboard>
                              )}
                            </p>
                          </div>
                        ) : null}
                        {card.docstatus === 1 && (
                          <CButton
                            color="primary"
                            className="mt-2 w-full"
                            onClick={() => handleShowCredentials(index)}
                          >
                            {showCredentials[index] ? (
                              <div className="flex justify-center items-center">
                                Hide Pass Credentials{' '}
                                <RxEyeOpen className="text-lg font-bold ml-2" />
                              </div>
                            ) : (
                              <div className="flex justify-center items-center">
                                Show Pass Credentials{' '}
                                <GoEyeClosed className="text-lg font-bold ml-2" />
                              </div>
                            )}
                          </CButton>
                        )}
                        <CButton
                          color="dark"
                          className="mt-2 w-full"
                          onClick={() => handleViewMore(card)}
                        >
                          View Details
                        </CButton>
                      </CCardBody>
                    </CCard>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* APPROVED */}
        <div>
          {approvedCards.length === 0 ? null : ( // </div> //   </p> //     No boarding passes have been completed yet. //   <p className="text-md text-gray-500 mt-2"> //   <p className="text-xl font-semibold text-gray-600">No Boarding Passes</p> //   <CIcon icon={cilInfo} size="xl" className="text-gray-400 mb-3" /> // <div className="w-full text-center py-4 rounded-lg shadow-inner">
            <>
              <h2 className="text-lg mb-1 ml-2 text-[#176BB1]">COMPLETED</h2>
              <div className="mx-1 m-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {approvedCards.map((card, index) => (
                  <CCard key={index} className="my-1 border rounded-xl">
                    <div
                      className={`py-1 text-center text-sm font-semibold ${getStatusColorClasses(
                        card.workflow_state,
                      )}`}
                    >
                      STATUS: {card.workflow_state?.toUpperCase()}
                    </div>
                    <CCardBody
                      className={`text-center p-4 dark:text-white ${getCardBackgroundColor(
                        card.authorization_type,
                      )}`}
                    >
                      <CIcon
                        icon={cilFlightTakeoff}
                        height={30}
                        className="text-white dark:text-blue-400"
                      />
                      <h5 className="text-xl font-bold mb-2 text-white dark:text-blue-400">
                        {card.organization}
                      </h5>
                      <div className="flex justify-around items-center my-2">
                        <div>
                          <p className="text-md text-gray-600 dark:text-white">Pass ID</p>
                          <p className="text-lg font-semibold text-white">{card.pass_id}</p>
                        </div>
                        <CIcon icon={cilArrowCircleRight} height={30} style={{ color: 'white' }} />
                        <div>
                          <p className="text-md text-gray-600 dark:text-white">Class</p>
                          <p className="text-lg font-semibold text-white">
                            {card.authorization_type === 'U'
                              ? 'UAT'
                              : card.authorization_type === 'P'
                                ? 'PROD'
                                : card.authorization_type}
                          </p>
                        </div>
                      </div>
                      <div className="barcode flex justify-center items-center mb-2">
                        <img
                          src="https://www.barcodesinc.com/generator/image.php?code=1234567890&style=196&type=C128B&width=300&height=80&xres=1&font=3"
                          alt="Barcode"
                        />
                      </div>
                      {card.docstatus === 1 ? (
                        <div className="mb-0 text-white">
                          <p>
                            <strong>Username:</strong>{' '}
                            {showCredentials[index]
                              ? card.username
                              : card.username?.substring(0, 3) + '...'}
                            <CopyToClipboard text={card.username}>
                              <CIcon
                                icon={cilCopy}
                                height={15}
                                className="cursor-pointer ml-2"
                                onClick={() =>
                                  toastNotification('Successfully copied to clipboard!', 'success')
                                }
                              />
                            </CopyToClipboard>
                          </p>
                          <p>
                            <strong>Password:</strong>{' '}
                            {showCredentials[index]
                              ? decryptedPasswords[index] || 'Decrypting...'
                              : card.password?.substring(0, 3) + '...'}
                            {showCredentials[index] && decryptedPasswords[index] && (
                              <CopyToClipboard text={decryptedPasswords[index]}>
                                <CIcon
                                  icon={cilCopy}
                                  height={15}
                                  className="cursor-pointer ml-2"
                                  onClick={() =>
                                    toastNotification(
                                      'Successfully copied to clipboard!',
                                      'success',
                                    )
                                  }
                                />
                              </CopyToClipboard>
                            )}
                          </p>
                        </div>
                      ) : null}
                      {card.docstatus === 1 && (
                        <CButton
                          color="primary"
                          className="mt-2 w-full"
                          onClick={() => handleShowCredentials(index)}
                        >
                          {showCredentials[index] ? (
                            <div className="flex justify-center items-center">
                              Hide Pass Credentials <RxEyeOpen className="text-lg font-bold ml-2" />
                            </div>
                          ) : (
                            <div className="flex justify-center items-center">
                              Show Pass Credentials{' '}
                              <GoEyeClosed className="text-lg font-bold ml-2" />
                            </div>
                          )}
                        </CButton>
                      )}
                      <CButton
                        color="dark"
                        className="mt-2 w-full"
                        onClick={() => handleViewMore(card)}
                      >
                        View Details
                      </CButton>
                    </CCardBody>
                  </CCard>
                ))}
              </div>
            </>
          )}
        </div>
      </>
    )
  }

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
            <strong className="text-lg">Organizations & Credentials</strong>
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
            ) : (
              <button
                className="ml-3 px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
                onClick={() => navigate('/boarding-pass-applications')}
              >
                Onboard Facility
              </button>
            )}

            <button
              className="ml-3 px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
              onClick={handleRequestNewAuth}
            >
              New Credentials
            </button>
          </div>
        </CCardHeader>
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
          ) : organizations?.length === 0 ? (
            <div className="m-auto w-full text-center">
              <p className="mb-2">Sorry, you have not onboarded any organizations.</p>
              <CButton style={buttonStyles} onClick={() => navigate('/boarding-pass-applications')}>
                Click here to onboard
              </CButton>
            </div>
          ) : !selectedOrg ? (
            <>
              {/* <p className="mx-4 mb-3 text-lg text-gray-500 text-center mb-0">
                Select a facility to view its Authentication Credentials
              </p> */}
              <div className="w-full m-auto">
                <CTable hover responsive className="shadow-sm">
                  <CTableHead>
                    <CTableRow className="bg-light">
                      <CTableHeaderCell scope="col">Organization Name</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Facility Code</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Industry</CTableHeaderCell>
                      <CTableHeaderCell scope="col">Details</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {organizations?.map((org, index) => (
                      <CTableRow
                        key={index}
                        onClick={() => selectedOrganizationHandler(org)}
                        className="cursor-pointer transition-all duration-300 hover:bg-gray-100"
                      >
                        <CTableDataCell>
                          <span className="text-[#176BB1]">{org.organization_name}</span>
                        </CTableDataCell>
                        <CTableDataCell>
                          <span className=" px-2 py-1 rounded-md text-sm">
                            {org.master_facility_code_number}
                          </span>
                        </CTableDataCell>
                        <CTableDataCell>
                          <span className="text-center">{org.industry}</span>
                        </CTableDataCell>

                        <CTableDataCell>
                          <span className="bg-[#176BB1] text-white px-2 py-1 rounded-md text-sm">
                            View
                          </span>
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </div>
            </>
          ) : (
            <BoardingPassesList />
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
// <CCard key={index} className="my-3 border rounded-lg">
//   <CCardBody
//     className={`text-center p-4 dark:text-white ${getCardBackgroundColor(card.authorization_type)}`}
//   >
//     <CIcon
//       icon={cilFlightTakeoff}
//       height={30}
//       className="text-white dark:text-blue-400"
//     />
//     <h5 className="text-xl font-bold mb-2 text-white dark:text-blue-400">
//       {card.organization}
//     </h5>
//     <div className="flex justify-around items-center my-2">
//       <div>
//         <p className="text-md text-gray-600 dark:text-white">Pass ID</p>
//         <p className="text-lg font-semibold">{card.pass_id}</p>
//       </div>
//       <CIcon icon={cilArrowRight} height={30} />
//       <div>
//         <p className="text-md text-gray-600 dark:text-white">Class</p>
//         <p className="text-lg font-semibold">
//           {card.authorization_type === 'U'
//             ? 'UAT'
//             : card.authorization_type === 'P'
//               ? 'PROD'
//               : card.authorization_type}
//         </p>
//       </div>
//     </div>
//     <div className="barcode flex justify-center items-center mb-2">
//       <img
//         src="https://www.barcodesinc.com/generator/image.php?code=1234567890&style=196&type=C128B&width=300&height=80&xres=1&font=3"
//         alt="Barcode"
//       />
//     </div>
//     <div className="mb-2">
//       <p>
//         <strong>API Key:</strong>{' '}
//         {showCredentials[index]
//           ? card.api_key
//           : card.api_key?.substring(0, 3) + '...'}
//         <CopyToClipboard text={card.api_key}>
//           <CIcon
//             icon={cilCopy}
//             height={15}
//             className="cursor-pointer ml-2"
//             onClick={() =>
//               toastNotification('Successfully copied to clipboard!', 'success')
//             }
//           />
//         </CopyToClipboard>
//       </p>
//       <p>
//         <strong>APIs Secret:</strong>{' '}
//         {showCredentials[index]
//           ? card.api_secret
//           : card.api_secret?.substring(0, 3) + '...'}
//         <CopyToClipboard text={card.api_secret}>
//           <CIcon
//             icon={cilCopy}
//             height={15}
//             className="cursor-pointer ml-2"
//             onClick={() =>
//               toastNotification('Successfully copied to clipboard!', 'success')
//             }
//           />
//         </CopyToClipboard>
//       </p>
//     </div>
//     <CButton
//       color="primary"
//       className="mt-2 w-full"
//       onClick={() => handleShowCredentials(index)}
//     >
//       {showCredentials[index] ? (
//         <div className="flex justify-center items-center">
//           Hide Pass Credentials <RxEyeOpen className="text-lg font-bold ml-2" />
//         </div>
//       ) : (
//         <div className="flex justify-center items-center">
//           Show Pass Credentials <GoEyeClosed className="text-lg font-bold ml-2" />
//         </div>
//       )}
//     </CButton>
//     <CButton
//       color="secondary"
//       className="mt-2 w-full"
//       onClick={() => handleViewMore(card)}
//     >
//       View More
//     </CButton>
//   </CCardBody>
// </CCard>

// {
//   "name": "P00009",
//   "creation": "2024-08-21 15:56:51.033592",
//   "modified": "2024-08-21 15:56:51.033592",
//   "modified_by": "Administrator",
//   "owner": "Administrator",
//   "docstatus": 0,
//   "idx": 0,
//   "organization": "Michelle Hospital",
//   "system_name": "Health Records System",
//   "base_url": "hrs.com",
//   "authorization_type": "P",
//   "validate_url": "hrs.com",
//   "callback_url": "hrs.com",
//   "package": "Mango Flavor",
//   "interoperability_layer": null,
//   "public_key": "SDF",
//   "private_key": "ASDF",
//   "client_id": null,
//   "client_secret": null,
//   "_user_tags": null,
//   "_comments": null,
//   "_assign": null,
//   "_liked_by": null,
//   "username": null,
//   "password": null,
//   "amended_from": null,
//   "workflow_state": "Draft",
//   "pass_id": "P00009",
//   "products": []
// }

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
// }, [organization])

// const refreshBoardingPasses = async () => {
//   mutate()
// }
