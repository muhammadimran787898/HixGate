import React, { useRef, useState } from 'react'
import _nav from '../../../_nav'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import { cilLibraryAdd, cilCopy, cilArrowRight, cilFlightTakeoff } from '@coreui/icons'
import { RxEyeOpen } from 'react-icons/rx'
import { GoEyeClosed } from 'react-icons/go'
import { useCurrentUser } from '../../../components/UserContext'
import {
  CCol,
  CToaster,
  CCard,
  CCardBody,
  CCardHeader,
  CTab,
  CTabContent,
  CTabList,
  CTabPanel,
  CTabs,
  CButton,
  CInputGroupText,
  CInputGroup,
  CForm,
  CFormInput,
  CFormLabel,
  CFormTextarea,
  CFormSelect,
  CToastBody,
  CToast,
  CToastHeader,
  CCardImage,
  CCardTitle,
  CCardText,
  CListGroup,
  CListGroupItem,
  CCardLink,
} from '@coreui/react'

const BoardingPass = () => {
  const [toast, addToast] = useState(0)
  const [showCredentials, setShowCredentials] = useState({})
  const [showDropdowns, setShowDropdowns] = useState(false)
  const toaster = useRef()
  const currentUserDetails = useCurrentUser()

  console.log(currentUserDetails)

  const toggleDropdowns = () => {
    setShowDropdowns(!showDropdowns)
  }

  const handleShowCredentials = (index) => {
    setShowCredentials((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }))
  }

  const cardsData = [
    {
      entityName: 'Avenue Hospital',
      subEntities: ['AvenueCBD', 'AvenueParklands'],
      passID: 'AVH076',
      domain: 'Sandbox',
      apiKey: 'h9Xjw93d339',
      apiSecret: '5ijemj932e93',
      createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
      class: 'UAT',
      authType: 'UAT',
      products: ['Medichek', 'PracticeManager'],
    },
    {
      entityName: 'Avenue Hospital',
      subEntities: ['AvenueGigiri', 'AvenueKaren'],
      passID: 'AKH0190',
      domain: 'Sandbox',
      apiKey: '9a3i239jd3',
      apiSecret: 'k0q23jdfi3',
      createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
      class: 'PROD',
      authType: 'Production',
      products: ['Bulk', 'Medichek', 'PracticeManager'],
    },
    // Add more card data as needed
  ]

  const exampleToast = (
    <CToast title="CoreUI for React.js">
      <CToastHeader closeButton>
        <svg
          className="rounded me-2"
          width="20"
          height="20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
          role="img"
        >
          <rect width="100%" height="100%" fill="#007aff"></rect>
        </svg>
        <strong className="me-auto">Castle</strong>
      </CToastHeader>
      <CToastBody>Copied to clipboard!</CToastBody>
    </CToast>
  )

  return (
    <CCol xs={15} className="m-auto">
      <CCard className="mb-4">
        <CCardHeader>
          <strong>API Access Details</strong>
        </CCardHeader>
        <CCardBody>
          <p className="text-body-secondary small">
            You can make requests for API authorizations here. You can also view the list of all the
            authorizations given to you for different applicaions, products and sub-entities.
          </p>
          <CTabs activeItemKey={2}>
            <CTabList variant="underline-border">
              <CTab aria-controls="api-request-tab" itemKey={1}>
                API Access Request
              </CTab>
              <CTab aria-controls="authorizations-tab" itemKey={2}>
                Authorizations
              </CTab>
            </CTabList>
            <CTabContent>
              {/* -----------------------   APIs Access Data ------------------------ */}
              <CTabPanel className="py-3" aria-labelledby="api-tab-pane" itemKey={1}>
                <CCol xs={12}>
                  <CCard className="mb-4">
                    <CCardHeader>
                      <strong>Get Authorized</strong>
                    </CCardHeader>
                    <CCardBody>
                      <div className="flex  m-auto justify-center items-center ">
                        <div className="w-3/4 px-4 flex flex-row lg:flex-nowrap flex-wrap justify-evenly ">
                          <div
                            className="flex flex-col justify-center m-auto  mx-2 w-auto"
                            onClick={toggleDropdowns}
                          >
                            <p className="text-center"> Request New Credentials</p>
                            <CIcon
                              customClassName="sidebar-brand-full"
                              icon={cilLibraryAdd}
                              height={180}
                              width={180}
                              style={{ textAlign: 'center', marginBottom: '1rem' }}
                            />{' '}
                          </div>
                          {showDropdowns && (
                            <div className="flex flex-col justify-evenly mx-2 w-3/4">
                              <fieldset className="border border-gray-300 p-4 rounded-lg">
                                <legend className="text-lg font-semibold px-2">
                                  Make Application
                                </legend>
                                <div className="mb-3  ">
                                  <CInputGroup className="mb-3">
                                    <CInputGroupText id="inputGroup-sizing-default">
                                      Server
                                    </CInputGroupText>
                                    <CFormSelect
                                      aria-label="Sizing example input"
                                      aria-describedby="inputGroup-sizing-default"
                                      options={[
                                        'Select a server',
                                        { label: 'One', value: '1' },
                                        { label: 'Two', value: '2' },
                                        { label: 'Three', value: '3', disabled: true },
                                      ]}
                                    />
                                  </CInputGroup>
                                </div>
                                <div className="mb-3">
                                  <CInputGroup className="mb-3">
                                    <CInputGroupText id="inputGroup-sizing-default">
                                      Application
                                    </CInputGroupText>

                                    <CFormSelect
                                      aria-label="Default select example"
                                      options={[
                                        'Select an Application',
                                        { label: 'One', value: '1' },
                                        { label: 'Two', value: '2' },
                                        { label: 'Three', value: '3', disabled: true },
                                      ]}
                                    />
                                  </CInputGroup>
                                </div>
                                <div className="mb-3">
                                  <CInputGroup className="mb-3">
                                    <CInputGroupText id="inputGroup-sizing-default">
                                      Authorization Type
                                    </CInputGroupText>

                                    <CFormSelect
                                      aria-label="Default select example"
                                      options={[
                                        'Select a Type',
                                        { label: 'UAT', value: '1' },
                                        { label: 'Production', value: '2' },
                                      ]}
                                    />
                                  </CInputGroup>
                                </div>
                                <div className="m-auto w-full text-center">
                                  <CButton color="primary" type="submit">
                                    Submit
                                  </CButton>
                                </div>
                              </fieldset>
                            </div>
                          )}
                        </div>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CTabPanel>

              {/* -----------------------   APIs Authorized ------------------------ */}
              <CTabPanel className="py-3" aria-labelledby="api-tab-pane" itemKey={2}>
                <CCol xs={12}>
                  <CCard className="mb-4">
                    <CCardHeader>
                      <strong>View Passes</strong>
                    </CCardHeader>
                    <CCardBody>
                      <div className="flex fex-row m-auto justify-evenly items-center">
                        <div className="w-5/6 justify-evenly flex flex-row flex-wrap">
                          {cardsData.map((card, index) => (
                            <div
                              key={index}
                              className="lg:w-full w-1/2 lg:mx-0 mx-4 flex justify-center"
                            >
                              <CCard
                                key={index}
                                className="boarding-pass-card my-2 rounded-lg"
                                // style={{ width: '100%' }}
                              >
                                <div className="flex lg:flex-nowrap flex-wrap">
                                  <div className="lg:w-1/3 max-w-full">
                                    <CCardBody
                                      className="text-center"
                                      style={{
                                        backgroundColor: '#f3f4f6',
                                        color: '#1f2937',
                                        padding: '16px',
                                        // maxWidth: '30%',
                                      }}
                                    >
                                      <div>
                                        <div>
                                          <CIcon
                                            icon={cilFlightTakeoff}
                                            height={30}
                                            style={{ color: '#4B49B6' }}
                                          />
                                          <h5
                                            className="text-xl font-bold mb-2"
                                            style={{ color: '#4B49B6' }}
                                          >
                                            {card.entityName}
                                          </h5>
                                        </div>
                                        <div className="flex justify-around items-center my-0">
                                          <div>
                                            <p
                                              className="text-md text-gray-600"
                                              style={{ color: '#4B49B6' }}
                                            >
                                              Pass ID
                                            </p>
                                            <p className="text-lg font-semibold">{card.passID}</p>
                                          </div>
                                          <div>
                                            <CIcon icon={cilArrowRight} height={30} />
                                          </div>
                                          <div>
                                            <p
                                              className="text-md text-gray-600"
                                              style={{ color: '#4B49B6' }}
                                            >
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
                                      </div>
                                    </CCardBody>
                                  </div>

                                  <CCardBody style={{ padding: '20px' }}>
                                    <div className="flex lg:flex-nowrap flex-wrap lg:mt-8">
                                      <div className=" lg:m-4 m-0">
                                        {' '}
                                        <CCardText className="text-left">
                                          <strong>Entity Name:</strong> {card.entityName}
                                        </CCardText>
                                        <CCardText>
                                          <strong>API Key:</strong>{' '}
                                          {showCredentials[index]
                                            ? card.apiKey
                                            : card.apiKey.substring(0, 3) + '...'}
                                          <CopyToClipboard text={card.apiKey}>
                                            <CIcon
                                              icon={cilCopy}
                                              height={15}
                                              style={{ cursor: 'pointer', marginLeft: '5px' }}
                                              onClick={() => addToast(exampleToast)}
                                            />
                                          </CopyToClipboard>
                                          <CToaster
                                            ref={toaster}
                                            push={toast}
                                            placement="top-end"
                                          />
                                        </CCardText>
                                        <CCardText>
                                          <strong>APIs Secret:</strong>{' '}
                                          {showCredentials[index]
                                            ? card.apiSecret
                                            : card.apiSecret.substring(0, 3) + '...'}
                                          <CopyToClipboard text={card.apiSecret}>
                                            <CIcon
                                              icon={cilCopy}
                                              height={15}
                                              style={{ cursor: 'pointer', marginLeft: '5px' }}
                                              onClick={() => addToast(exampleToast)}
                                            />
                                          </CopyToClipboard>
                                          <CToaster
                                            ref={toaster}
                                            push={toast}
                                            placement="top-end"
                                          />
                                        </CCardText>
                                        <CCardText className="text-left">
                                          <strong>Licensed sub-entities :</strong>{' '}
                                          {card.subEntities.length}
                                        </CCardText>
                                        <CCardText className="text-left">
                                          <strong>Authorization Type:</strong> {card.authType}
                                        </CCardText>
                                      </div>
                                      <div className=" lg:mx-4 ">
                                        {' '}
                                        <CCardText className="text-left">
                                          <strong>Server:</strong> OpenHIM
                                        </CCardText>
                                        <CCardText className="text-left">
                                          <div className="flex flex-row items-center flex-wrap">
                                            <strong>Sub entities:</strong>
                                            {card.subEntities.map((subEntity, index) => (
                                              <p
                                                key={index}
                                                className="bg-gray-200 p-1 m-1 rounded-lg text-sm"
                                              >
                                                {subEntity}
                                              </p>
                                            ))}
                                          </div>
                                        </CCardText>
                                        <CCardText className="text-left">
                                          <div className="flex flex-row items-center flex-wrap">
                                            <strong>Products:</strong>
                                            {card.products.map((subEntity, index) => (
                                              <p
                                                key={index}
                                                className="bg-gray-200 p-1 m-1 rounded-lg text-sm"
                                              >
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
                            </div>
                          ))}
                        </div>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CTabPanel>
              {/* -----------------------   END ------------------------ */}
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default BoardingPass
