import React from 'react'
import { CButton } from '@coreui/react'

const Requirementsandstandards = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }
  return (
    <div>
      Requirement
      <CButton
        color="primary w-full mt-4"
        className="px-4 py-2"
        onClick={handleProceed}
        style={{ backgroundColor: '#176BB1', border: '0px' }}
      >
        Proceed
      </CButton>
    </div>
  )
}

export default Requirementsandstandards
