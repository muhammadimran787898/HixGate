import React, { useState } from 'react'
import OrganizationEntitySearch from '../../../components/OrganizationEntitySearch'
import OTPVerificationOrganization from '../../../components/OTPVerificationOrganization'
import EntityDetails from '../../../components/EntityDetails'
import Confirmation from '../../../components/Confirmation'
import { useAtom } from 'jotai'
import { currentStepAtom } from '../../../components/Atoms'

const OrganizationRegistrationWizard = () => {
  const [currentStep, setCurrentStep] = useAtom(currentStepAtom)

  const handleNext = () => {
    setCurrentStep((prevStep) => (prevStep < steps.length - 1 ? prevStep + 1 : prevStep))
  }

  const handlePrev = () => {
    setCurrentStep((prevStep) => (prevStep > 0 ? prevStep - 1 : prevStep))
  }

  const steps = [
    <OrganizationEntitySearch key={'step1'} handleNext={handleNext} />,
    <OTPVerificationOrganization key={'step2'} handleNext={handleNext} handlePrev={handlePrev} />,
    <EntityDetails key={'step3'} handleNext={handleNext} handlePrev={handlePrev} />,
    <Confirmation key={'step4'} handleNext={handleNext} handlePrev={handlePrev} />,
  ]

  return (
    <div>
      {steps[currentStep]}
      <div>
        {/* <button onClick={handlePrev} disabled={currentStep === 0}>
          Previous
        </button>
        <button onClick={handleNext} disabled={currentStep === steps.length - 1}>
          Next
        </button> */}
      </div>
    </div>
  )
}

export default OrganizationRegistrationWizard
