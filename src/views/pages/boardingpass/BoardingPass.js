import React, { useState, useEffect } from 'react'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import { cilCopy, cilArrowRight, cilFlightTakeoff, cilLibraryAdd } from '@coreui/icons'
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
  const [showRequestForm, setShowRequestForm] = useState(false)
  const boardingPasses = useAtomValue(boardingPassesAtom)
  const uniqueOrganizations = Array.isArray(boardingPasses)
    ? [...new Set(boardingPasses.map((pass) => pass.organization))]
    : []
  const [isLoading, setIsLoading] = useState(false)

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
    if (cardClass === 'P') return 'bg-green-200 dark:bg-green-600 text-white'
    return 'bg-white dark:bg-gray-700'
  }

  const setBoardingPasses = useSetAtom(boardingPassesAtom)
  const [organization, setOrganization] = useState('Michelle Hospital')

  const encodedOrganization = encodeURIComponent(organization)

  const fetchBoardingPasses = async () => {
    try {
      setIsLoading(true)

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
      toastNotification(response.data.message, 'success')
    } catch (error) {
      console.error('Failed to fetch boarding passes:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchBoardingPasses()
  }, [showRequestForm])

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

  return (
    <CCard className="mb-4 dark:bg-gray-800 ">
      <CCardHeader className="dark:bg-gray-700 dark:text-white">
        <strong>Boarding Passes</strong>
      </CCardHeader>
      <CCardBody className=" dark:text-white">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <CSpinner
              size="sm"
              variant="grow"
              className="mb-3"
              style={{ width: '1.5rem', height: '1.5rem' }}
            />
            <p className="text-md font-semibold">Loading Boarding Passes...</p>
          </div>
        ) : (
          <>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <CCard className="my-3 bg-blue-100 dark:bg-blue-800">
                <CCardBody
                  className="text-center p-4 flex flex-col justify-center items-center cursor-pointer"
                  onClick={handleRequestNewAuth}
                >
                  <CIcon icon={cilLibraryAdd} height={100} color="white" className="mb-2" />
                  <h5 className="text-xl font-bold">Request New Auth</h5>
                </CCardBody>
              </CCard>
              {filteredCards.map((card, index) => (
                <CCard key={index} className="my-3 border rounded-lg">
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
                    <div className="mb-2">
                      <p>
                        <strong>API Key:</strong>{' '}
                        {showCredentials[index]
                          ? card.api_key
                          : card.api_key?.substring(0, 3) + '...'}
                        <CopyToClipboard text={card.api_key}>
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
                        <strong>APIs Secret:</strong>{' '}
                        {showCredentials[index]
                          ? card.api_secret
                          : card.api_secret?.substring(0, 3) + '...'}
                        <CopyToClipboard text={card.api_secret}>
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
                    <CButton
                      color="secondary"
                      className="mt-2 w-full"
                      onClick={() => handleViewMore(card)}
                    >
                      View More
                    </CButton>
                  </CCardBody>
                </CCard>
              ))}
            </div>
          </>
        )}
      </CCardBody>

      {/* Existing Card Details Modal */}
      <CModal
        visible={selectedCard !== null}
        onClose={handleCloseModal}
        size="lg"
        alignment="center"
      >
        <CModalHeader
          closeButton
          className={`${getCardBackgroundColor(selectedCard?.authorization_type)} dark:text-white`}
        >
          {selectedCard?.organization} Details
        </CModalHeader>
        <CModalBody
          className={`${getCardBackgroundColor(selectedCard?.authorization_type)} dark:text-white`}
        >
          {selectedCard && (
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
                      {selectedCard.products}
                    </span>
                  ))}
                </p>
                <p>
                  <strong>Date Created:</strong> {selectedCard.creation}
                </p>
              </div>
            </div>
          )}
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
