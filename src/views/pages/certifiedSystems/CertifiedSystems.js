import CIcon from '@coreui/icons-react'
import { CCardBody, CModal, CModalBody, CModalHeader, CAlert, CButton } from '@coreui/react'
import React, { useState } from 'react'
import { cilLibraryAdd, cilInfo, cilX } from '@coreui/icons'
import PrerequisitesChecklist from '@src/components/PrerequisitesChecklist'

const CertifiedSystems = () => {
  const [showPrerequisitesChecklist, setShowPrerequisitesChecklist] = useState(false)
  const [showInfoAlert, setShowInfoAlert] = useState(true)

  const handleClosePrerequisitesForm = () => {
    setShowPrerequisitesChecklist(false)
  }

  const handleObtainSystemCertificate = () => {
    setShowPrerequisitesChecklist(true)
  }

  return (
    <div>
      {!showInfoAlert && (
        <CButton
          color="info"
          variant="outline"
          className="mb-3 bg-blue-200"
          onClick={() => setShowInfoAlert(true)}
        >
          <CIcon icon={cilInfo} className="me-2" />
          Show Infotip
        </CButton>
      )}
      {showInfoAlert && (
        <CAlert
          color="info"
          variant="outline"
          className="d-flex align-items-center mb-4 position-relative bg-blue-200 "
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
      <div className="w-full h-64 flex justify-center items-center text-center py-0 rounded-lg shadow-inner">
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

        {/* Prerequisites Checklist Modal */}
        <CModal
          visible={showPrerequisitesChecklist}
          onClose={handleClosePrerequisitesForm}
          size="xl"
          alignment="center"
        >
          <CModalHeader closeButton className="font-bold text-xl">
            System Integration Prerequisites Checklist
          </CModalHeader>
          <CModalBody className=" ">
            <PrerequisitesChecklist handleClosePrerequisitesForm={handleClosePrerequisitesForm} />
          </CModalBody>
        </CModal>
      </div>
    </div>
  )
}

export default CertifiedSystems
