import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CCard, CCardBody, CCol, CRow, CButton } from '@coreui/react'
import CompletedIllustration from '../assets/undraw/undraw_completed.svg'

const Confirmation = ({ setCurrentStep, currentStep }) => {
  const navigate = useNavigate()

  const handleContinue = () => {
    setCurrentStep(currentStep + 1)
  }

  const handleExit = () => {
    navigate('/boarding-pass')
  }

  return (
    <CCard className="text-center">
      <CCardBody>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <img
              src={CompletedIllustration}
              alt="Completion Illustration"
              style={{ maxWidth: '200px', marginBottom: '2rem', margin: 'auto' }}
            />
            <h2 className="mb-4">Facility Onboarding Successfully Completed!</h2>
            <p className="mb-5">
              You will now be redirected to the credentials page where you can make authorization
              requests for your faciliy&aposs systems.
            </p>
            <CRow className="justify-content-center">
              <CCol xs={12} sm={6} md={4} className="mb-3">
                <CButton color="secondary" size="md" className="px-4 w-100" onClick={handleExit}>
                  Exit
                </CButton>
              </CCol>
            </CRow>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>
  )
}

export default Confirmation
