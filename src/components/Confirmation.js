import React from 'react'
import { CCard, CCardBody, CCol, CRow, CButton } from '@coreui/react'
import CompletedIllustration from '../assets/undraw/undraw_completed.svg'

const Confirmation = () => {
  return (
    <CCard className="mx-auto my-5 text-center border-0" style={{ maxWidth: '600px' }}>
      <CCardBody>
        <CRow className="justify-content-center">
          <CCol xs={12} md={8} className="d-flex flex-column align-items-center">
            <img
              src={CompletedIllustration}
              alt="Completed"
              className="img-fluid mb-4"
              style={{ maxHeight: '300px' }}
            />
            <h2 className="mb-3">Registration Completed!</h2>
            <p className="text-muted mb-4">Your information has been successfully submitted.</p>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>
  )
}

export default Confirmation
