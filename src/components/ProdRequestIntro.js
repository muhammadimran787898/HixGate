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
             className="w-full py-3 px-4 bg-[#176BB1] hover:bg-[#2d93e6] text-white font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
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
