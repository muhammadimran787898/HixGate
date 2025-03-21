import CIcon from '@coreui/icons-react'
import {
  CCardBody,
  CModal,
  CModalBody,
  CModalHeader,
  CAlert,
  CButton,
  CCard,
  CCardHeader,
} from '@coreui/react'
import React, { useState } from 'react'
import { cilLibraryAdd, cilInfo, cilX } from '@coreui/icons'
import PrerequisitesChecklist from '@src/components/PrerequisitesChecklist'
import CertifiedSystemInfoCard from '@src/components/SystemCertifications/CertifiedSystemInfoCard'
import StepIndicator from './components/stepper'

const CertifiedSystems = () => {
  const [showPrerequisitesChecklist, setShowPrerequisitesChecklist] = useState(false)
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  const [systemCertifiedData, setSystemCertifiedData] = useState(null)

  const [certifiedSystems, setCertifiedSystems] = useState([
    {
      applications: [
        {
          value: 'JSON',
          label: 'JSON',
        },
      ],
      systemName: 'Tiberbu HMIS',
      vendorName: 'Tiberbu',
      systemVersion: 'v.1.1',
      isWebBased: false,
      isMobileEnabled: false,
      isDesktopApp: false,
      isMonolithic: false,
      supportsFHIR: false,
      isContainerDeployable: ['on'],
      supportsHelmCharts: false,
      supportsOpenShift: true,
      isHipaaCompliant: false,
      supportsDirectProtocol: false,
      supportsCDA: true,
      hasApiRateLimiting: false,
      isScalable: false,
      supportsDataSegmentation: false,
      hasPatientConsent: false,
      usesMFA: false,
      usesHttps: false,
      supportsRBAC: false,
      hasDisasterRecovery: false,
      hasAuditLogging: false,
      isCertified: false,
    },
  ])

  const handleClosePrerequisitesForm = () => {
    setShowPrerequisitesChecklist(false)
  }

  const handleObtainSystemCertificate = () => {
    setShowPrerequisitesChecklist(true)
  }

  const handleViewMore = () => {
    // console.log('View more clicked')
  }

  return (
    <div>
      {showInfoAlert && (
        <CAlert
          color="info"
          variant="outline"
          className="d-flex align-items-center mb-2 position-relative bg-blue-200 "
          onClick={() => setShowInfoAlert(false)}
        >
          <CIcon icon={cilInfo} className="flex-shrink-0 me-3" width={24} height={24} />
          <div className="fs-6">
            Here you can certify your systems to obtain authentication credentials for integrating
            with the Health Information Exchange (HIE). This process ensures that your system meets
            our security and compatibility standards.
          </div>
          <CButton
            color="info"
            variant="ghost"
            size="sm"
            className="position-absolute top-0 end-0 mt-1 me-1"
            onClick={() => setShowInfoAlert(false)}
          >
            <CIcon icon={cilX} />
          </CButton>
        </CAlert>
      )}
      <CCard className="mb-4 ">
        <CCardHeader className="flex items-center justify-between">
          <div className="flex items-center">
            <strong className="text-lg">Request System certificate</strong>
            {!showInfoAlert && (
              <CIcon
                icon={cilInfo}
                className="ms-2 text-xl cursor-pointer text-blue-200" // Adjust size and margin
                onClick={() => setShowInfoAlert(true)}
              />
            )}
          </div>

          {/* <div className="text-white">
            <button
              className="ml-3 px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
              onClick={handleObtainSystemCertificate}
            >
              New Certificate
            </button>
          </div> */}
        </CCardHeader>

        <div className="p-6">
          <StepIndicator />
        </div>

        <CCardBody className="">
          {certifiedSystems.length < 1 ? (
            <CCardBody
              className="text-center py-4 flex flex-col justify-center items-center cursor-pointer"
              onClick={handleObtainSystemCertificate}
            >
              <CIcon icon={cilLibraryAdd} height={40} color="white" className="mb-3" />
              <p className="text-xl font-semibold text-gray-600">Request System Certificate</p>
              <p className="text-md text-gray-500 mt-1">
                Click here to request a new system certificate
              </p>
            </CCardBody>
          ) : null}

          {/* {certifiedSystems.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {certifiedSystems.map((system, index) => (
                <div key={index}>
                  <CertifiedSystemInfoCard
                    systemName={system.systemName}
                    systemVersion={system.systemVersion}
                    vendorName={system.vendorName}
                    isCertified={system.isCertified}
                    onViewMore={handleViewMore}
                  />
                </div>
              ))}
            </div>
          )} */}

          {/* Prerequisites Checklist Modal */}
          <CModal
            visible={showPrerequisitesChecklist}
            onClose={handleClosePrerequisitesForm}
            size="xl"
            alignment="center"
          >
            <CModalHeader closeButton className="font-bold text-xl">
              System Certification Checklist
            </CModalHeader>
            <CModalBody className="">
              <PrerequisitesChecklist
                systemCertifiedData={systemCertifiedData}
                setSystemCertifiedData={setSystemCertifiedData}
                handleClosePrerequisitesForm={handleClosePrerequisitesForm}
                setCertifiedSystems={setCertifiedSystems}
                certifiedSystems={certifiedSystems}
              />
            </CModalBody>
          </CModal>
        </CCardBody>
      </CCard>
      {/* <p className="mx-4 mb-3 text-lg text-gray-500 text-center mb-0">Your Certified Facilities</p> */}
    </div>
  )
}

export default CertifiedSystems
