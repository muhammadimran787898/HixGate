import React from 'react'
import { CCard, CCardBody, CButton } from '@coreui/react'

import 'tailwindcss/tailwind.css'

const AuthRequestIntro = ({ currentStep, setCurrentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  return (
    <CCard>
      <CCardBody className="bg-blue-100 text-center">
        <h2 className="text-2xl font-bold mb-4 text-center">Request UAT Credentials</h2>

        <p className="mb-4">
          This process will create an organization. The credentials provided will be used for your{' '}
          <strong>UAT</strong> needs across all applications within <strong>one</strong>{' '}
          organization.
        </p>

        <p className="mb-4">
          These credentials will give you access to a sandboxed environment where you can safely
          test and validate our applications without affecting live data.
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

export default AuthRequestIntro
