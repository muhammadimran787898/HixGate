import React from 'react'
import { useForm } from 'react-hook-form'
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
} from '@coreui/react'

const PrerequisitesChecklist = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <CCard className="mb-4">
      <CCardHeader>
        <h4>System Integration Prerequisites Checklist</h4>
      </CCardHeader>
      <CCardBody>
        <CForm onSubmit={handleSubmit(onSubmit)}>
          <CRow>
            <CCol md={6}>
              <h5>System Basics</h5>
              <CFormCheck
                id="isWebBased"
                label="Is the system web-based?"
                {...register('isWebBased')}
              />
              <CFormCheck
                id="isMobileEnabled"
                label="Is the system mobile-enabled?"
                {...register('isMobileEnabled')}
              />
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
            </CCol>
            <CCol md={6}>
              <h5>Security</h5>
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
              <h5>Compliance & Standards</h5>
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
              <h5>Performance & Scalability</h5>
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
              <CFormSelect
                aria-label="Uptime guarantee"
                label="System uptime guarantee"
                options={[
                  'Select uptime guarantee',
                  { label: '99.9%', value: '99.9' },
                  { label: '99.99%', value: '99.99' },
                  { label: '99.999%', value: '99.999' },
                ]}
                {...register('uptimeGuarantee')}
              />
            </CCol>
          </CRow>
          <CRow className="mt-4">
            <CCol md={6}>
              <h5>Data Management</h5>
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
              <CFormSelect
                aria-label="Data formats"
                label="Supported data formats for import/export"
                options={[
                  { label: 'JSON', value: 'json' },
                  { label: 'XML', value: 'xml' },
                  { label: 'Both JSON and XML', value: 'both' },
                ]}
                {...register('dataFormats')}
                multiple
              />
            </CCol>
            <CCol md={6}>
              <h5>Additional Information</h5>
              <CFormSelect
                aria-label="Authentication protocols"
                label="Supported authentication protocols"
                options={[
                  { label: 'OAuth 2.0', value: 'oauth2' },
                  { label: 'OpenID Connect', value: 'oidc' },
                  { label: 'SAML', value: 'saml' },
                ]}
                {...register('authProtocols')}
                multiple
              />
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
            </CCol>
          </CRow>
          <CRow className="mt-4">
            <CCol>
              <CButton type="submit" color="primary">
                Submit Prerequisites
              </CButton>
            </CCol>
          </CRow>
        </CForm>
      </CCardBody>
    </CCard>
  )
}

export default PrerequisitesChecklist
