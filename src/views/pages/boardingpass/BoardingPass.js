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
} from '@coreui/react'
import { toastNotification } from '../../../utils/ToastNotifications'
import RequestCredentialsForm from '../../../components/CredentialsRequestForm'
import { cardsData } from '../../../dummyData/dummyData'
import { boardingPassesAtom, isLoadingAtom } from '@src/atoms'
import { useAtomValue } from 'jotai'

const BoardingPass = () => {
  const [showCredentials, setShowCredentials] = useState({})
  const [selectedCard, setSelectedCard] = useState(null)
  const [filteredCards, setFilteredCards] = useState([])
  const [accessTypeFilter, setAccessTypeFilter] = useState('')
  const [organizationFilter, setOrganizationFilter] = useState('')
  const [passIdFilter, setPassIdFilter] = useState('')
  const [organizations, setOrganizations] = useState([])
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const boardingPasses = useAtomValue(boardingPassesAtom)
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
  }

  const handleCloseRequestForm = () => {
    setShowRequestForm(false)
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

      console.log('API Response:', response)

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

  const handleShowCredentials = (index) => {
    setShowCredentials((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }))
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
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facility_boarding_passes?organization=${encodedOrganization}`,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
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

  const testOrganizations = [
    {
      organization_name: 'Thika General Hospital',
      master_facility_code_number: '12345',
      industry: 'Public Healthcare Facility',
      name: 'Sunny Valley General Hospital',
    },
    {
      organization_name: 'Michelle Hospital',
      master_facility_code_number: '10101010',
      industry: 'Private Healthcare Facility',
      name: 'Green Hills Medical Center',
    },
    {
      organization_name: 'Karen Center',
      master_facility_code_number: '24680',
      industry: 'Community Healthcare',
      name: 'Riverside Community Clinic',
    },
  ]

  const fetchUserOrganizations = async () => {
    try {
      setIsLoading(true)
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/api/method/hie_castle.hie_castle.api.doctype_apis.fetch_facilities_by_user`,
        {
          email: 'michellemwangim@gmail.com',
        },
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
          },
        },
      )

      console.log(response.data.message.result)
      setOrganizations(response.data.message.result)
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
  const BoardingPassesList = () => {
    const pendingCards = filteredCards
      .filter((card) => ['pending', 'draft'].includes(card.workflow_state?.toLowerCase()))
      .reverse()

    const approvedCards = filteredCards
      .filter((card) => !['pending', 'draft'].includes(card.workflow_state?.toLowerCase()))
      .reverse()

    return (
      <>
        {/* FILTERS */}
        <div className="m-4 grid grid-cols-1 md:grid-cols-3 gap-4 ">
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
            onChange={(e) => setOrganizationFilter(e.target.value)}
            options={[
              { label: 'All Facilities', value: '' },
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
          <h2 className="text-2xl mb-1 ml-4 text-[#176BB1]">PENDING</h2>
          <div className="overflow-x-auto">
            <div className="flex space-x-4 px-4 py-0" style={{ minWidth: 'max-content' }}>
              {pendingCards.map((card, index) => (
                <CCard key={index} className="my-3 border rounded-lg">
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
                      <CIcon icon={cilArrowCircleRight} height={30} style={{ color: 'white' }} />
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
                    {/* <div className="barcode flex justify-center items-center mb-2">
                      <img
                        src="https://www.barcodesinc.com/generator/image.php?code=1234567890&style=196&type=C128B&width=300&height=80&xres=1&font=3"
                        alt="Barcode"
                      />
                    </div> */}
                    {card.docstatus === 1 ? (
                      <div className="mb-0">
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
                            ? card.password
                            : card.password?.substring(0, 3) + '...'}
                          <CopyToClipboard text={card.password}>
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
                            Show Pass Credentials <GoEyeClosed className="text-lg font-bold ml-2" />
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
          </div>
        </div>

        {/* APPROVED */}
        <div>
          <h2 className="text-2xl mb-1 ml-4 text-[#176BB1]">COMPLETED</h2>
          <div className="mx-4 m-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {approvedCards.map((card, index) => (
              <CCard key={index} className="my-3 border rounded-xl">
                <div
                  className={`py-1 text-center text-sm font-semibold ${getStatusColorClasses(card.workflow_state)}`}
                >
                  STATUS: {card.workflow_state?.toUpperCase()}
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
                          ? card.password
                          : card.password?.substring(0, 3) + '...'}
                        <CopyToClipboard text={card.password}>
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
                          Show Pass Credentials <GoEyeClosed className="text-lg font-bold ml-2" />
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
        </div>
        {/* BPS */}
        {/* <div className=" w-5/6 m-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredCards.map((card, index) => (
            <CCard key={index} className="my-3 border rounded-lg">
              <div className="bg-green-100 text-green-600 py-1 text-center text-sm font-semibold">
                STATUS: {card.workflow_state?.toUpperCase()}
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
                <div className="flex justify-around items-center my-2">
                  <div>
                    <p className="text-md text-gray-600 dark:text-white">Pass ID</p>
                    <p className="text-lg font-semibold">{card.pass_id}</p>
                  </div>
                  <CIcon icon={cilArrowRight} height={30} />
                  <div>
                    <p className="text-md text-gray-600 dark:text-white">Class</p>
                    <p className="text-lg font-semibold">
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
                  <div className="mb-0">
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
                        ? card.password
                        : card.password?.substring(0, 3) + '...'}
                      <CopyToClipboard text={card.password}>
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
                        Show Pass Credentials <GoEyeClosed className="text-lg font-bold ml-2" />
                      </div>
                    )}
                  </CButton>
                )}
                <CButton color="dark" className="mt-2 w-full" onClick={() => handleViewMore(card)}>
                  View Details
                </CButton>
              </CCardBody>
            </CCard>
          ))}
        </div> */}
      </>
    )
  }

  console.log(selectedOrg)

  return (
    <CCard className="mb-4 ">
      <CCardHeader>
        <strong>Boarding Passes</strong>
      </CCardHeader>
      {/* {selectedOrg && <BoardingPassesList />} */}
      <CCardBody className="dark:text-white">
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
        ) : organizations.length === 0 ? (
          <div className="m-auto w-full text-center">
            <p>Sorry, you have not onboarded any organizations.</p>
            <CButton style={buttonStyles} onClick={() => navigate('/boarding-pass-applications')}>
              Click here to onboard
            </CButton>
          </div>
        ) : !selectedOrg ? (
          <>
            <p className="mx-4 text-lg text-gray-500">
              Select an Organization to view its Boarding Passes
            </p>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 px-4">
              <CCard className="bg-blue-100 dark:bg-blue-800 h-52">
                <CCardBody
                  className="text-center p-4 flex flex-col justify-center items-center cursor-pointer"
                  onClick={handleRequestNewAuth}
                >
                  <CIcon icon={cilLibraryAdd} height={100} color="white" className="mb-2" />
                  <h5 className="text-xl font-bold">Request New Auth</h5>
                </CCardBody>
              </CCard>
              {organizations.map((org, index) => (
                <div key={index} className="h-52">
                  <OrganizationCard
                    organization={org}
                    onSelect={() => selectedOrganizationHandler(org)}
                  />
                </div>
              ))}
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
        size="lg"
        alignment="center"
      >
        <CModalHeader closeButton className="font-bold">
          Request New Credentials
        </CModalHeader>
        <CModalBody className=" ">
          <RequestCredentialsForm
            cardsData={cardsData}
            onSubmit={handleSubmitCredentials}
            setShowRequestForm={setShowRequestForm}
            showRequestForm={showRequestForm}
          />
        </CModalBody>
      </CModal>
    </CCard>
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
