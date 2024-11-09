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
        <h2 className="text-2xl font-bold mb-4 text-center">Onboard a New Facility</h2>

        <p className="mb-4">
          This process will onboard an organization or facility onto our platform. You will need the
          {`organization's`} unique <strong>Registration Number</strong> to complete the onboarding.
        </p>

        <p className="mb-4">
          After the organization is successfully onboarded, you can certify its systems and obtain
          the necessary authorization credentials for integration.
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
