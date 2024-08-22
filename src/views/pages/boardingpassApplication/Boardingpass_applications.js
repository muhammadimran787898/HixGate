import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import unDrawRestricted from '../../../assets/undraw/undraw_secure_login_pdn4.svg'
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

const Boardingpass_applications = () => {
  const { register, handleSubmit, setValue } = useForm()
  const [isVerified, setIsVerified] = useState(true)

  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong> Select Application Type</strong>
        </CCardHeader>
        <CCardBody>
          <CTabs activeItemKey={2}>
            <CTabList variant="underline-border">
              <CTab
                aria-controls="uat-tab-pane"
                itemKey={1}
                // style={{ color: itemKey === 1 ? '#176BB1' : 'black' }}
              >
                Flight Simulation (UAT)
              </CTab>
              <CTab
                aria-controls="production-tab-pane"
                itemKey={2}
                // style={{ color: itemKey === 2 ? '#176BB1' : 'black' }}
              >
                Flight (Production)
              </CTab>
            </CTabList>
            <CTabContent>
              <CTabPanel className="py-3 w-2/3 m-auto" aria-labelledby="uat-tab-pane" itemKey={1}>
                {/* ------------------------------ */}
                <UATAuthStepper />
              </CTabPanel>
              <CTabPanel className="py-3" aria-labelledby="production-tab-pane" itemKey={2}>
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
