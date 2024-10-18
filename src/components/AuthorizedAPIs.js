import React, { useState } from 'react'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import { cilCopy, cilArrowRight, cilFlightTakeoff } from '@coreui/icons'
import { RxEyeOpen } from 'react-icons/rx'
import { GoEyeClosed } from 'react-icons/go'
import { CCol, CCard, CCardBody, CCardHeader, CTabPanel, CButton, CCardText } from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { cardsData } from '../dummyData/dummyData'
const AuthorizedAPIs = () => {
  const [showCredentials, setShowCredentials] = useState({})

  const handleShowCredentials = (index) => {
    setShowCredentials((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }))
  }

<<<<<<< HEAD
  const CopyToClipboard = ({ card }) => {
    // Function to copy text to clipboard
    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(card.apiKey) // Copy to clipboard
        toastNotification('Successfully copied to clipboard!', 'success') // Show success notification
      } catch (error) {
        toastNotification('Failed to copy to clipboard', 'error') // Show error notification in case of failure
      }
    }

    return (
      <CIcon
        icon={cilCopy}
        height={15}
        style={{ cursor: 'pointer', marginLeft: '5px' }}
        onClick={handleCopy} // Call handleCopy when clicked
      />
    )
=======
  const handleCopy = (card) => {
    try {
      navigator.clipboard.writeText(card.apiKey) // Copy to clipboard
      toastNotification('Successfully copied to clipboard!', 'success') // Show success notification
    } catch (error) {
      toastNotification('Failed to copy to clipboard', 'error') // Show error notification in case of failure
    }
>>>>>>> 893b5a1 (optimization & enhanced)
  }

  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>View Passes</strong>
        </CCardHeader>
        <CCardBody>
          {cardsData.map((card, index) => (
            <CCard key={index} className="my-3">
              <div className="flex md:flex-row flex-col">
                {/* -------- 1st Part Boarding Pass Section --------*/}
                {/* <CCardBody className="text-center bg-gray-100 text-gray-800 p-4"> */}
                <CCardBody className="text-center bg-gray-50 text-gray-900  p-4">
                  <div>
                    <div>
                      <CIcon icon={cilFlightTakeoff} height={30} style={{ color: '#4B49B6' }} />
                      <h5 className="text-xl font-bold mb-2" style={{ color: '#4B49B6' }}>
                        {card.entityName}
                      </h5>
                    </div>
                    <div className="flex justify-around items-center my-0">
                      <div>
                        <p className="text-md text-gray-600" style={{ color: '#4B49B6' }}>
                          Pass ID
                        </p>
                        <p className="text-lg font-semibold">{card.passID}</p>
                      </div>
                      <div>
                        <CIcon icon={cilArrowRight} height={30} />
                      </div>
                      <div>
                        <p className="text-md text-gray-600" style={{ color: '#4B49B6' }}>
                          Class
                        </p>
                        <p className="text-lg font-semibold">{card.class}</p>
                      </div>
                    </div>
                    <div
                      className="barcode flex justify-center align-middle items-center mb-2"
                      style={{ margin: '6px auto' }}
                    >
                      <img
                        src="https://www.barcodesinc.com/generator/image.php?code=1234567890&style=196&type=C128B&width=300&height=80&xres=1&font=3"
                        alt="Barcode"
                      />
                    </div>
                    <CButton
                      color="primary"
                      className="mt-0 w-full"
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
                  </div>
                </CCardBody>
                {/* -------- 2nd Part Boarding Pass Section --------*/}
                <CCardBody style={{ padding: '20px' }}>
                  <div className="flex lg:flex-nowrap flex-wrap ">
                    {/* First half of boarding pass details */}
                    <div className=" lg:m-4 m-0">
                      <CCardText className="text-left">
                        <strong>Entity Name:</strong> {card.entityName}
                      </CCardText>
                      <CCardText>
                        <strong>API Key:</strong>{' '}
                        {showCredentials[index] ? card.apiKey : card.apiKey.substring(0, 3) + '...'}
                        {/* <CopyToClipboard text={card.apiKey}>
                          <CIcon
                            icon={cilCopy}
                            height={15}
                            style={{ cursor: 'pointer', marginLeft: '5px' }}
                            onClick={() =>
                              toastNotification('Successfully copied to clipboard!', 'success')
                            }
                          />
                        </CopyToClipboard> */}
                        <CIcon
                          icon={cilCopy}
                          height={15}
                          style={{ cursor: 'pointer', marginLeft: '5px' }}
                          onClick={() => handleCopy(card)} // Call handleCopy when clicked
                        />
                      </CCardText>
                      <CCardText>
                        <strong>APIs Secret:</strong>{' '}
                        {showCredentials[index]
                          ? card.apiSecret
                          : card.apiSecret.substring(0, 3) + '...'}
                        <CopyToClipboard text={card.apiSecret} />
                        {/* <CopyToClipboard text={card.apiSecret}>
                          <CIcon
                            icon={cilCopy}
                            height={15}
                            style={{ cursor: 'pointer', marginLeft: '5px' }}
                            onClick={() =>
                              toastNotification('Successfully copied to clipboard!', 'success')
                            }
                          />
                        </CopyToClipboard> */}
                      </CCardText>
                      <CCardText className="text-left">
                        <strong>Licensed sub-entities :</strong> {card.subEntities.length}
                      </CCardText>
                      <CCardText className="text-left">
                        <strong>Authorization Type:</strong> {card.authType}
                      </CCardText>
                    </div>
                    {/* 2nd half of boarding pass details */}
                    <div className=" xl:mx-4 xl:mt-0">
                      <CCardText className="text-left">
                        <strong>Server:</strong> OpenHIM
                      </CCardText>
                      <CCardText className="text-left">
                        <div className="flex flex-row items-center flex-wrap">
                          <strong>Sub entities:</strong>
                          {card.subEntities.map((subEntity, index) => (
                            <p key={index} className="bg-gray-200 p-1 m-1 rounded-lg text-sm">
                              {subEntity}
                            </p>
                          ))}
                        </div>
                      </CCardText>
                      <CCardText className="text-left">
                        <div className="flex flex-row items-center flex-wrap">
                          <strong>Products:</strong>
                          {card.products.map((subEntity, index) => (
                            <p key={index} className="bg-gray-200 p-1 m-1 rounded-lg text-sm">
                              {subEntity}
                            </p>
                          ))}
                        </div>
                      </CCardText>
                      <CCardText className="text-left">
                        <strong>Date Created:</strong> {card.createdOn}
                      </CCardText>
                    </div>
                  </div>
                </CCardBody>
              </div>
            </CCard>
          ))}
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default AuthorizedAPIs
// className="boarding-pass-card my-2 rounded-lg w-full lg:mx-0 mx-4 flex justify-center lg:flex-nowrap flex-nowrap"
