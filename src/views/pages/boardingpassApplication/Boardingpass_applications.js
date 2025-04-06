import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import unDrawRestricted from '../../../assets/undraw/undraw_secure_login_pdn4.svg'
import { cilLibraryAdd, cilInfo, cilX } from '@coreui/icons'
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'
import OrganizationRegistrationStepper from '../organizationRegistrationStepper/OrganizationRegistrationStepper'
import {
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CForm,
  CFormLabel,
  CFormInput,
  CAlert,
  CTab,
  CTabContent,
  CTabList,
  CTabPanel,
  CTabs,
} from '@coreui/react'
import UATAuthRequest from '../../../components/UATAuthRequest'
import UATAuthStepper from '../../../components/UATAuthStepper'
import CIcon from '@coreui/icons-react'

import { useAtom } from 'jotai'
import { facilityAtoms } from '@src/state/atoms/index'

const Boardingpass_applications = () => {
  const { selectedOrganizationAtom, globalOrganizationsAtom } = facilityAtoms
  const { register, handleSubmit, setValue } = useForm()

  const [isVerified, setIsVerified] = useState(true)
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  const [currorga] = useAtom(globalOrganizationsAtom)
  const [selectedOrganization, setSelectedOrganization] = useAtom(selectedOrganizationAtom)
  const [isLoading, setIsLoading] = useState(true)
  const [userOrganizations, setUserOrganizations] = useAtom(globalOrganizationsAtom)
  const navigate = useNavigate()
  const selectedOrganizationHandler = (org) => {
    // setSelectedOrg(org)
    setSelectedOrganization(org)
    // fetchBoardingPassesByOrganization(org.organization_name)
  }

  // console.log(currorga)

  return (
    <CCol xs={12}>
      {showInfoAlert && (
        <CAlert
          color="info"
          variant="outline"
          className="d-flex align-items-center mb-4 position-relative bg-blue-200 "
          onClick={() => setShowInfoAlert(false)}
        >
          <CIcon icon={cilInfo} className="flex-shrink-0 me-3" width={24} height={24} />
          <div className="fs-6">
            This is the first step to accessing the facility&poss system and obtaining integration
            credentials. Here, you can onboard a facility using its unique registration number. You
            can also view a list of all the facilitioes you have Onboarded.
          </div>
        </CAlert>
      )}
      <CCard className="mb-4">
        <CCardHeader className="flex items-center">
          <strong className="text-lg">Onboard a Facility</strong>
          {!showInfoAlert && (
            <CIcon
              icon={cilInfo}
              className="ms-2 text-xl cursor-pointer text-blue-200" // Adjust size and margin
              onClick={() => setShowInfoAlert(true)}
            />
          )}
        </CCardHeader>

        <CCardBody>
          <CTabs activeItemKey={1}>
            <CTabList variant="underline-border">
              <CTab aria-controls="production-tab-pane" itemKey={1}>
                New Facility
              </CTab>
              <CTab aria-controls="uat-tab-pane" itemKey={2}>
                Onboarded Facilities
              </CTab>
            </CTabList>
            <CTabContent>
              <CTabPanel className="py-3" aria-labelledby="production-tab-pane" itemKey={1}>
                {/* ------------------------------ */}
                {isVerified ? (
                  <div className="w-full mx-2 m-auto">
                    <OrganizationRegistrationStepper />
                  </div>
                ) : (
                  <div className="text-center text-lg font-semibold my-3">
                    You are not authorized to view this content. Request authorization{' '}
                    <span className="text-blue-600">here</span>.
                    <img
                      src={unDrawRestricted}
                      alt="No data illustration"
                      className=" mx-auto w-full max-h-40"
                    />
                  </div>
                )}
              </CTabPanel>
              <CTabPanel
                className="py-4 w-full mx-auto"
                aria-labelledby="uat-tab-pane"
                itemKey={2}
              >
                <div className="w-full">
                  <CTable hover responsive className="shadow-lg rounded-lg overflow-hidden">
                    <CTableHead>
                      <CTableRow className="bg-[#f8f9fa]">
                        <CTableHeaderCell scope="col" className="py-3 px-4 font-semibold">
                          Organization Name
                        </CTableHeaderCell>
                        <CTableHeaderCell scope="col" className="py-3 px-4 font-semibold">
                          Facility Code
                        </CTableHeaderCell>
                        <CTableHeaderCell scope="col" className="py-3 px-4 font-semibold">
                          Industry
                        </CTableHeaderCell>
                        <CTableHeaderCell scope="col" className="py-3 px-4 font-semibold">
                          County
                        </CTableHeaderCell>
                        <CTableHeaderCell
                          scope="col"
                          className="py-3 px-4 font-semibold text-center"
                        >
                          Details
                        </CTableHeaderCell>
                        <CTableHeaderCell
                          scope="col"
                          className="py-3 px-4 font-semibold text-center"
                        >
                          Credentials
                        </CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {userOrganizations?.map((org, index) => (
                        <CTableRow
                          key={index}
                          onClick={() => {
                            setIsLoading(true)
                            setSelectedOrganization(org)
                            selectedOrganizationHandler(org)
                            setIsLoading(false)
                          }}
                          className={`cursor-pointer transition-all duration-300 hover:bg-gray-100 ${
                            index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                          }`}
                        >
                          <CTableDataCell className="py-3 px-4 border-t">
                            <span className="text-[#176BB1] font-medium">
                              {org.organization_name}
                            </span>
                          </CTableDataCell>
                          <CTableDataCell className="py-3 px-4 border-t">
                            <span className="bg-gray-100 px-3 py-1 rounded-md text-sm font-medium">
                              {org.master_facility_code_number}
                            </span>
                          </CTableDataCell>
                          <CTableDataCell className="py-3 px-4 border-t">
                            <span>{org.industry}</span>
                          </CTableDataCell>
                          <CTableDataCell className="py-3 px-4 border-t">
                            <span>{org.county}</span>
                          </CTableDataCell>
                          <CTableDataCell className="py-3 px-4 border-t text-center">
                            <button
                              className="bg-[#176BB1] text-white px-4 py-2 rounded-md text-sm font-medium transition-all hover:bg-[#135694] focus:ring-2 focus:ring-[#176BB1] focus:ring-opacity-50"
                              onClick={(e) => {
                                e.stopPropagation()
                                navigate(`/facility/${org.organization_name}`)
                              }}
                            >
                              View Details
                            </button>
                          </CTableDataCell>
                          <CTableDataCell className="py-3 px-4 border-t text-center">
                            <button
                              className="bg-[#176BB1] text-white px-4 py-2 rounded-md text-sm font-medium transition-all hover:bg-[#135694] focus:ring-2 focus:ring-[#176BB1] focus:ring-opacity-50"
                              onClick={(e) => {
                                e.stopPropagation()
                                navigate(`/boarding-pass?facility=${org.organization_name}`)
                              }}
                            >
                              Create Credentials
                            </button>
                          </CTableDataCell>
                        </CTableRow>
                      ))}
                    </CTableBody>
                  </CTable>
                </div>
              </CTabPanel>
              {/* <CTabPanel className="py-3 w-full m-auto" aria-labelledby="uat-tab-pane" itemKey={2}>
                <div className="w-full m-auto">
                  <CTable hover responsive className="shadow-sm">
                    <CTableHead>
                      <CTableRow className="bg-light">
                        <CTableHeaderCell scope="col">Organization Name</CTableHeaderCell>
                        <CTableHeaderCell scope="col">Facility Code</CTableHeaderCell>
                        <CTableHeaderCell scope="col">Industry</CTableHeaderCell>
                        <CTableHeaderCell scope="col">County</CTableHeaderCell>
                        <CTableHeaderCell scope="col">Details</CTableHeaderCell>
                        <CTableHeaderCell scope="col">Credentials</CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>
                    <CTableBody>
                      {userOrganizations?.map((org, index) => (
                        <CTableRow
                          key={index}
                          onClick={() => {
                            setIsLoading(true)
                            setSelectedOrganization(org)
                            selectedOrganizationHandler(org)
                            setIsLoading(false)
                          }}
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
                            <span className="text-center">{org.county}</span>
                          </CTableDataCell>

                          <CTableDataCell>
                            <div className="flex gap-2">
                              <span
                                className="bg-[#176BB1] text-white px-5 py-1 rounded-md text-md"
                                onClick={() => {
                                  navigate(`/facility/${org.organization_name}`)
                                }}
                              >
                                View Details
                              </span>
                            </div>
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="flex gap-2">
                              <span
                                className="bg-[#176BB1] text-white px-5 py-1 rounded-md text-md"
                                onClick={() =>
                                  navigate(`/boarding-pass?facility=${org.organization_name}`)
                                }
                              >
                                Create Credentials
                              </span>
                            </div>
                          </CTableDataCell>
                        </CTableRow>
                      ))}
                    </CTableBody>
                  </CTable>
                </div>
              </CTabPanel> */}
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default Boardingpass_applications

// <div className="mt-2">
// <CFormLabel htmlFor="primaryFirstName">
//   Application Name <span className="text-red-600 text-md">*</span>
// </CFormLabel>
// <CFormInput
//   type="text"
//   id="application_name"
//   aria-label="application_name"
//   placeholder=""
//   {...register('application_name', { required: true })}
// />
// {errors.contact_name && (
//   <span className="text-red-600 text-sm">This is a required field</span>
// )}
// </div>
