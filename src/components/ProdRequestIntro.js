import React from 'react'
import { CCard, CCardBody, CButton } from '@coreui/react'

import 'tailwindcss/tailwind.css'

const ProdRequestIntro = ({ currentStep, setCurrentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  return (
    <CCard>
      <CCardBody className="bg-blue-100 text-center">
        <h2 className="text-2xl font-bold mb-4 text-center">Request Production Credentials</h2>

        <p className="mb-4">
          This process will grant you authorization credentials that are are intended for use in the{' '}
          <strong>production</strong> environment and will be valid for <strong>ONE</strong>{' '}
          application or system.
        </p>

        <p className="mb-4">
          Please ensure you keep these credentials secure and do not share them with unauthorized
          parties. They provide access to live data and systems.
        </p>

        <div className="text-center">
          <CButton
            color="primary w-full mt-4"
            className="px-4 py-2"
            onClick={handleProceed}
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            Proceed
          </CButton>
        </div>
      </CCardBody>
    </CCard>
  )
}

export default ProdRequestIntro
