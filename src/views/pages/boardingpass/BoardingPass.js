import React, { useState, useEffect } from 'react'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import { cilCopy, cilArrowRight, cilFlightTakeoff, cilLibraryAdd } from '@coreui/icons'
import { RxEyeOpen } from 'react-icons/rx'
import { GoEyeClosed } from 'react-icons/go'
import {
  CCol,
  CCard,
  CCardBody,
  CFormSelect,
  CFormInput,
  CCardHeader,
  CModal,
  CModalBody,
  CModalHeader,
  CTabPanel,
  CButton,
  CCardText,
} from '@coreui/react'
import { toastNotification } from '../../../components/ToastNotifications'
import RequestCredentialsForm from '../../../components/CredentialsRequestForm'
import { cardsData } from '../../../dummyData/dummyData'

const BoardingPass = () => {
  const [showCredentials, setShowCredentials] = useState({})
  const [selectedCard, setSelectedCard] = useState(null)
  const [filteredCards, setFilteredCards] = useState(cardsData)
  const [classFilter, setClassFilter] = useState('')
  const [entityFilter, setEntityFilter] = useState('')
  const [passIdFilter, setPassIdFilter] = useState('')
  const [showRequestForm, setShowRequestForm] = useState(false)
  const uniqueEntities = [...new Set(cardsData.map((card) => card.entityName))]

  useEffect(() => {
    const filtered = cardsData.filter(
      (card) =>
        (classFilter === '' || card.class === classFilter) &&
        (entityFilter === '' || card.entityName === entityFilter) &&
        (passIdFilter === '' || card.passID.toLowerCase().includes(passIdFilter.toLowerCase())),
    )
    setFilteredCards(filtered)
  }, [classFilter, entityFilter, passIdFilter, cardsData])

  const handleRequestNewAuth = () => {
    setShowRequestForm(true)
  }

  const handleCloseRequestForm = () => {
    setShowRequestForm(false)
  }

  const handleSubmitCredentials = async (data) => {
    try {
      // Here you would make your API call
      // For this example, we'll simulate an API call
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
    if (cardClass === 'UAT') return 'bg-gray-200 dark:bg-gray-600 text-white'
    if (cardClass === 'PROD') return 'bg-green-200 dark:bg-green-600 text-white'
    return 'bg-white dark:bg-gray-700'
  }

  return (
    <CCard className="mb-4 dark:bg-gray-800 ">
      <CCardHeader className="dark:bg-gray-700 dark:text-white">
        <strong>View Passes</strong>
      </CCardHeader>
      <CCardBody className=" dark:text-white">
        <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <CFormSelect
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            options={[
              { label: 'All Classes', value: '' },
              { label: 'UAT', value: 'UAT' },
              { label: 'PROD', value: 'PROD' },
            ]}
          />
          <CFormSelect
            value={entityFilter}
            onChange={(e) => setEntityFilter(e.target.value)}
            options={[
              { label: 'All Entities', value: '' },
              ...uniqueEntities.map((entity) => ({ label: entity, value: entity })),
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
              className="text-center p-4 bg-gray-50 dark:text-white flex flex-col justify-center items-center cursor-pointer"
              onClick={handleRequestNewAuth}
            >
              <CIcon icon={cilLibraryAdd} height={100} className="text-gray-500  mb-2" />
              <h5 className="text-xl font-bold ">Request New Auth</h5>
            </CCardBody>
          </CCard>
          {filteredCards.map((card, index) => (
            <CCard key={index} className="my-3 border rounded-lg">
              <CCardBody
                className={`text-center p-4 dark:text-white ${getCardBackgroundColor(card.class)}`}
              >
                <CIcon
                  icon={cilFlightTakeoff}
                  height={30}
                  className="text-white dark:text-blue-400"
                />
                <h5 className="text-xl font-bold mb-2 text-white dark:text-blue-400">
                  {card.entityName}
                </h5>
                <div className="flex justify-around items-center my-2">
                  <div>
                    <p className="text-md text-gray-600 dark:text-white">Pass ID</p>
                    <p className="text-lg font-semibold">{card.passID}</p>
                  </div>
                  <CIcon icon={cilArrowRight} height={30} />
                  <div>
                    <p className="text-md text-gray-600 dark:text-white">Class</p>
                    <p className="text-lg font-semibold">{card.class}</p>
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
                    {showCredentials[index] ? card.apiKey : card.apiKey.substring(0, 3) + '...'}
                    <CopyToClipboard text={card.apiKey}>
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
                      ? card.apiSecret
                      : card.apiSecret.substring(0, 3) + '...'}
                    <CopyToClipboard text={card.apiSecret}>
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
          className={`${getCardBackgroundColor(selectedCard?.class)} dark:text-white`}
        >
          {selectedCard?.entityName} Details
        </CModalHeader>
        <CModalBody className={`${getCardBackgroundColor(selectedCard?.class)} dark:text-white`}>
          {selectedCard && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p>
                  <strong>Entity Name:</strong> {selectedCard.entityName}
                </p>
                <p>
                  <strong>Authorized Application:</strong> {selectedCard.system}
                </p>
                <p>
                  <strong>Authorization Type:</strong> {selectedCard.authType}
                </p>
              </div>
              <div>
                <p>
                  <strong>Server:</strong> OpenHIM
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
                  <strong>Date Created:</strong> {selectedCard.createdOn}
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
        <CModalHeader closeButton className="bg-primary dark:bg-primary dark:text-white">
          Request New Credentials
        </CModalHeader>
        <CModalBody className=" ">
          <RequestCredentialsForm cardsData={cardsData} onSubmit={handleSubmitCredentials} />
        </CModalBody>
      </CModal>
    </CCard>
  )
}

export default BoardingPass
