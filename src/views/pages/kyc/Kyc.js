import React, { useEffect } from 'react'
import { useFrappeGetDoc, useFrappeGetDocList } from 'frappe-react-sdk'
import useSWR from 'swr'
import _nav from '../../../_nav'
import CIcon from '@coreui/icons-react'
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

import {
  cilLibraryAdd,
  cilCopy,
  cilArrowRight,
  cilFlightTakeoff,
  cilChevronCircleRightAlt,
  cilChevronCircleLeftAlt,
} from '@coreui/icons'

const Kyc = () => {
  // ------------------------- USING REACT FRAPPER SDK---------------------
  const { data, error, isLoading } = useFrappeGetDocList(
    'HIE Client', // The DocType you want to fetch
    // 'Tiberbu', // The name of the document you want to fetch
    {
      /** Fields to be fetched - Optional */
      fields: ['industry', 'organization_name'],
      /** Filters to be applied - SQL AND operation */
      filters: [],
      /** Filters to be applied - SQL OR operation */
      orFilters: [],
      /** Fetch from nth document in filtered and sorted list. Used for pagination  */
      limit_start: 0,
      /** Number of documents to be fetched. Default is 20  */
      limit: 10,
      /** Sort results by field and order  */
      orderBy: {
        field: 'creation',
        order: 'desc',
      },
      /** Fetch documents as a dictionary */
      asDict: false,
    },
  )

  useEffect(() => {
    if (data) {
      console.log('Data received using Frappe-React-SDK:', data)
    }
    if (error) {
      console.error('Error:', error)
    }
  }, [data, error])

  if (isLoading) {
    console.log('Loading...')
    // return <div>Loading...</div>
  }

  // ------------------------- USING USESWR ---------------------
  const serverurl = import.meta.env.VITE_API_SERVER_URL
  const localURL = 'http://localhost:8000/api/v2/document/HIE%20Client?fields=["*"]'
  const apiKey = import.meta.env.VITE_API_KEY
  const apiSecret = import.meta.env.VITE_API_SECRET

  const fetcher = async (url) => {
    const response = await fetch(url, {
      headers: {
        Authorization: `token ${apiKey}:${apiSecret}`,
      },
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    return response.json() // Return the JSON response
  }

  const { data: dataSWR, error: errorSWR } = useSWR(localURL, fetcher)

  useEffect(() => {
    if (dataSWR) {
      console.log('Data received using useSWR:', dataSWR)
    }
  }, [dataSWR])

  if (errorSWR) {
    console.log(errorSWR)
  } else if (!dataSWR) {
    console.log('Loading')
  } else {
    console.log('else clause')
  }

  return (
    <CCol xs={12} className="m-auto">
      <CCard className="mb-4">
        <CCardHeader>
          <strong>Client Details</strong>
        </CCardHeader>
        <CCardBody>
          <p className="text-body-secondary small">
            Kindly fill the information below as part of KYC
          </p>
          <CTabs activeItemKey={1}>
            <CTabList variant="underline-border">
              <CTab aria-controls="facility-tab-pane" itemKey={1}>
                Entity Details
              </CTab>
              <CTab aria-controls="contact-tab-pane" itemKey={2}>
                Organization Person Details
              </CTab>
              <CTab aria-controls="contact-tab-pane" itemKey={3}>
                Submission
              </CTab>
            </CTabList>
            <CTabContent>
              {/* -----------------------   Facility Details Data ------------------------ */}
              <CTabPanel className="py-3" aria-labelledby="facility-tab-pane" itemKey={1}>
                <CForm>
                  <div className="flex justify-evenly">
                    <div className="">
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">Industry</CFormLabel>
                        <CFormSelect
                          aria-label="Default select example"
                          options={[
                            'Select an Industry',
                            { label: 'One', value: '1' },
                            { label: 'Two', value: '2' },
                            { label: 'Three', value: '3', disabled: true },
                          ]}
                        />
                      </div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">
                          Physical Address
                        </CFormLabel>
                        <CFormTextarea id="exampleFormControlTextarea1" rows={3}></CFormTextarea>
                      </div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">
                          KRA PIN Number
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          placeholder="Default input"
                          aria-label="default input example"
                        />
                      </div>
                    </div>

                    <div className="">
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlInput1">Office Email</CFormLabel>
                        <CFormInput
                          type="text"
                          id="exampleFormControlInput1"
                          placeholder="name@example.com"
                          name="office_email"
                        />
                      </div>

                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">
                          Offical Phone Number
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          placeholder="Phone Number"
                          aria-label="default input example"
                        />
                      </div>
                    </div>
                  </div>
                </CForm>
                <div className="flex m-auto w-3/4 justify-end">
                  <CButton
                    color="primary"
                    type="submit"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    Next
                    <CIcon
                      customClassName="sidebar-brand-full"
                      icon={cilChevronCircleRightAlt}
                      height={25}
                    />
                  </CButton>
                </div>
              </CTabPanel>

              {/* -----------------------  Contact Person Details Data ------------------------ */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={2}>
                <div className="bg-gray-200 px-2 py-1 rounded-md mb-4 w-5/6 m-auto">
                  <p className="font-bold">Why do we need this information?</p>
                  <p>
                    This contact will be created as a customer in the incident report platform to
                    enable support. An alert will be sent to this acocunt for user activation
                  </p>
                </div>
                <CForm>
                  <div className="flex justify-evenly">
                    <div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">First Name</CFormLabel>
                        <CFormTextarea id="exampleFormControlTextarea1" rows={1}></CFormTextarea>
                      </div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">Last Name</CFormLabel>
                        <CFormTextarea id="exampleFormControlTextarea1" rows={1}></CFormTextarea>
                      </div>
                    </div>
                    <div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">Contact Email</CFormLabel>
                        <CFormInput
                          type="email"
                          //   placeholder="Email Address"
                          aria-label="default input example"
                        />
                      </div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="exampleFormControlTextarea1">
                          Offical Number
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          //   placeholder="Phone Number"
                          aria-label="default input example"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3"></div>
                </CForm>
                <div className="flex m-auto w-3/4 justify-end ">
                  <CButton
                    color="primary"
                    type="submit"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '5px' }}
                  >
                    <CIcon
                      customClassName="sidebar-brand-full"
                      icon={cilChevronCircleLeftAlt}
                      height={25}
                    />
                    Back
                  </CButton>
                  <CButton
                    color="primary"
                    type="submit"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '5px' }}
                  >
                    Next
                    <CIcon
                      customClassName="sidebar-brand-full"
                      icon={cilChevronCircleRightAlt}
                      height={25}
                    />
                  </CButton>
                </div>
              </CTabPanel>

              {/* -----------------------   END ------------------------ */}
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default Kyc
