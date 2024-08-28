import React, { useState } from 'react'
import { useForm, useController } from 'react-hook-form'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CForm,
  CFormCheck,
  CFormSelect,
  CButton,
  CFormLabel,
} from '@coreui/react'
import Multiselect from './Multiselect'
import { FaExclamationTriangle } from 'react-icons/fa'
import { dataImportOptions, defaultDataImportOptions } from '@src/dummyData/dummyData'
import { toastNotification } from '@src/utils/ToastNotifications'

const PrerequisitesChecklist = ({
  handleNextModal,
  currentStep,
  setCurrentStep,
  handleClosePrerequisitesForm,
}) => {
  // const { register, handleSubmit, control } = useForm()
  const [supportsFHIR, setSupportsFHIR] = useState(false)

  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applications: defaultDataImportOptions || [],
    },
  })

  const supportedAuthOptions = [
    { label: 'OAuth 2.0', value: 'oauth2' },
    { label: 'OpenID Connect', value: 'oidc' },
    { label: 'SAML', value: 'saml' },
  ]

  const onSubmit = (data) => {
    console.log(data)
  }

  const submitCertificationRequest = () => {
    // setCurrentStep(currentStep + 1)
    // handleNextModal()
    toastNotification('Certification request submitted successfully!', 'success')
    handleClosePrerequisitesForm()
  }
  return (
    <CCard className="mb-4">
      {/* <CCardHeader>
        <h5>Prerequisites Checklist</h5>
      </CCardHeader> */}

      <CCardBody>
        <div className="bg-blue-100 border-l-4 border-[#176BB1] text-[#176BB1] p-4 mb-4 flex items-center">
          <FaExclamationTriangle className="text-xl mr-2" />
          <p className="text-md">
            Please note: Fields marked with an asterisk (*) are mandatory for successful
            integration. Failure to meet these requirements may result in your integration request
            being denied.
          </p>
        </div>
        <CForm onSubmit={handleSubmit(onSubmit)} className="text-gray-700">
          <CRow>
            <CCol md={6}>
              <h6>System Basics</h6>
              <CFormCheck
                id="isWebBased"
                label="Is the system web-based?"
                className="custom-checkbox"
                {...register('isWebBased')}
              />
              <CFormCheck
                id="isMobileEnabled"
                label="Is the system mobile-enabled?"
                {...register('isMobileEnabled')}
              />
              <CFormCheck
                id="supportsFHIR"
                label="Does the system support FHIR standards?"
                {...register('supportsFHIR')}
                onChange={(e) => setSupportsFHIR(e.target.checked)} // Update state based on checkbox value
              />

              {supportsFHIR && (
                <CFormSelect
                  aria-label="FHIR version"
                  label="Supported FHIR version"
                  options={[
                    'Select FHIR version',
                    { label: 'FHIR R4', value: 'R4' },
                    { label: 'FHIR R5', value: 'R5' },
                  ]}
                  {...register('fhirVersion')}
                />
              )}
            </CCol>
            <CCol md={6}>
              <h6>Security</h6>
              <CFormCheck
                id="usesMFA"
                label="Does the system use Multi-Factor Authentication (MFA)?"
                {...register('usesMFA')}
              />
              <CFormCheck
                id="usesHttps"
                label="Does the system use HTTPS for all communications?"
                {...register('usesHttps')}
              />
              <CFormCheck
                id="supportsRBAC"
                label="Does the system support Role-Based Access Control (RBAC)?"
                {...register('supportsRBAC')}
              />
            </CCol>
          </CRow>
          <CRow className="mt-4">
            <CCol md={6}>
              <h6>Compliance & Standards</h6>
              <CFormCheck
                id="isHipaaCompliant"
                label="Is the system HIPAA compliant?"
                {...register('isHipaaCompliant')}
              />
              <CFormCheck
                id="supportsDirectProtocol"
                label="Does the system support Direct Protocol for secure messaging?"
                {...register('supportsDirectProtocol')}
              />
              <CFormCheck
                id="supportsCDA"
                label="Can the system generate and consume CDA documents?"
                {...register('supportsCDA')}
              />
            </CCol>
            <CCol md={6}>
              <h6>Performance & Scalability</h6>
              <CFormCheck
                id="hasApiRateLimiting"
                label="Does the system implement API rate limiting?"
                {...register('hasApiRateLimiting')}
              />
              <CFormCheck
                id="isScalable"
                label="Is the system scalable to handle increased load?"
                {...register('isScalable')}
              />
              {/* <CFormSelect
                aria-label="Uptime guarantee"
                label="System uptime guarantee"
                options={[
                  'Select uptime guarantee',
                  { label: '99.9%', value: '99.9' },
                  { label: '99.99%', value: '99.99' },
                  { label: '99.999%', value: '99.999' },
                ]}
                {...register('uptimeGuarantee')}
              /> */}
            </CCol>
          </CRow>
          <CRow className="mt-4">
            <CCol md={6}>
              <h6>Data Management</h6>
              <CFormCheck
                id="supportsDataSegmentation"
                label="Does the system support data segmentation for privacy?"
                {...register('supportsDataSegmentation')}
              />
              <CFormCheck
                id="hasPatientConsent"
                label="Does the system have a mechanism for handling patient consent?"
                {...register('hasPatientConsent')}
              />

              <CFormLabel htmlFor="authorization_type">
                Supported data formats for import/export
                <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <Multiselect
                control={control}
                name="data_formats"
                options={dataImportOptions}
                defaultSelectValue={defaultDataImportOptions}
              />
            </CCol>
            <CCol md={6}>
              <h6>Additional Information</h6>
              <CFormCheck
                id="hasDisasterRecovery"
                label="Does the system have a disaster recovery plan?"
                {...register('hasDisasterRecovery')}
              />
              <CFormCheck
                id="hasAuditLogging"
                label="Does the system have audit logging capabilities?"
                {...register('hasAuditLogging')}
              />
              <CFormLabel htmlFor="authorization_type">
                Supported authentication protocols
                <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <Multiselect
                control={control}
                name="auth_protocols"
                options={supportedAuthOptions}
                defaultSelectValue={supportedAuthOptions}
              />
            </CCol>
          </CRow>
          <CRow className="mt-4">
            <CCol>
              <CButton
                type="submit"
                color="primary"
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                className="w-full"
                onClick={submitCertificationRequest}
              >
                Submit Request
              </CButton>
            </CCol>
          </CRow>
        </CForm>
      </CCardBody>
    </CCard>
  )
}

export default PrerequisitesChecklist
