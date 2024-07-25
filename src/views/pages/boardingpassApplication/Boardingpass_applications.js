import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import unDrawRestricted from '../../../assets/undraw/undraw_secure_login_pdn4.svg'

import {
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CForm,
  CFormLabel,
  CFormInput,
  CRow,
  CAlert,
  CTab,
  CTabContent,
  CTabList,
  CTabPanel,
  CTabs,
  CFormCheck,
} from '@coreui/react'
import Kyc from '../kyc/Kyc'

const Boardingpass_applications = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()
  const [selectedOption, setSelectedOption] = useState('production')
  const [isVerified, setIsVerified] = useState(false)
  const [showDropdowns, setShowDropdowns] = useState(false)

  const toggleDropdowns = () => {
    setShowDropdowns(!showDropdowns)
  }

  const handleOptionChange = (option) => {
    setSelectedOption(option)
    setValue('application_type', option)
  }

  const handleUATApplication = () => {
    console.log('UAT Application')
  }

  const handleProductionApplication = () => {
    console.log('Production Application')
  }
  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong> Select Application Type</strong>
        </CCardHeader>
        <CCardBody>
          <CTabs activeItemKey={2}>
            <CTabList variant="underline-border">
              <CTab aria-controls="uat-tab-pane" itemKey={1}>
                Flight Simulation (UAT)
              </CTab>
              <CTab aria-controls="production-tab-pane" itemKey={2}>
                Flight (Production)
              </CTab>
            </CTabList>
            <CTabContent>
              <CTabPanel className="py-3" aria-labelledby="uat-tab-pane" itemKey={1}>
                <CForm onSubmit={handleSubmit(handleUATApplication)}>
                  <div className="my-2 mt-4 text-left">
                    <CFormLabel>Organization name</CFormLabel>
                    <CFormInput
                      placeholder="Enter a test organization name"
                      {...register('uat_organization_name', { required: true })}
                    />
                    <CAlert color="info" className="mt-4">
                      <p>
                        Selecting UAT will create a test organization. You can only have{' '}
                        <strong>one</strong> UAT organization. The credentials provided will be used
                        for all your testing needs across applications. For application-specific
                        credentials, create a production application.
                      </p>
                    </CAlert>
                  </div>
                  <CButton type="submit" color="primary" className="w-full py-2">
                    Submit Application
                  </CButton>
                </CForm>
              </CTabPanel>
              <CTabPanel className="py-3" aria-labelledby="production-tab-pane" itemKey={2}>
                {isVerified ? (
                  <Kyc />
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
