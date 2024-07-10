import React, { useRef, useState } from 'react'
import _nav from '../../../_nav'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import ReactImg from '../../../../src/assets/images/react.jpg'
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
