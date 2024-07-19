import React, { useRef, useState } from 'react'
import { useCurrentUser } from './UserContext'
// import _nav from '../../../_nav'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import CIcon from '@coreui/icons-react'
import { cilLibraryAdd, cilCopy, cilArrowRight, cilFlightTakeoff } from '@coreui/icons'
import { RxEyeOpen } from 'react-icons/rx'
import { GoEyeClosed } from 'react-icons/go'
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

const APIAccessRequest = () => {
  const [toast, addToast] = useState(0)
  const [showCredentials, setShowCredentials] = useState({})
  const [showDropdowns, setShowDropdowns] = useState(false)
  const toaster = useRef()
  const currentUserDetails = useCurrentUser()

  const toggleDropdowns = () => {
    setShowDropdowns(!showDropdowns)
  }

  return (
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
                      <legend className="text-lg font-semibold px-2">Make Application</legend>
                      <div className="mb-3  ">
                        <CInputGroup className="mb-3">
                          <CInputGroupText id="inputGroup-sizing-default">Server</CInputGroupText>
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
  )
}

export default APIAccessRequest
