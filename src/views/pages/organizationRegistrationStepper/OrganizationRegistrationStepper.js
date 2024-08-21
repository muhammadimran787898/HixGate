import React, { useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import 'tailwindcss/tailwind.css'
import OrganizationEntitySearch from '../../../components/OrganizationEntitySearch'
import OTPVerificationOrganization from '../../../components/OTPVerificationOrganization'
import EntityDetails from '../../../components/EntityDetails'
import Confirmation from '../../../components/Confirmation'
import RequestCredentialsForm from '../../../components/CredentialsRequestForm'
import ProdRequestIntro from '../../../components/ProdRequestIntro'

const steps = [
  { id: 1, name: 'Intro' },
  { id: 2, name: 'Find Facility' },
  { id: 3, name: 'Verification' },
  { id: 4, name: 'Facility Details' },
  { id: 5, name: 'Confirmation' },
  { id: 6, name: 'Authentication Request' },
]

const OrganizationRegistrationStepper = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [otp_record, setOTPRecord] = useState('')

  return (
    <div className="w-full mx-auto mt-2">
      <Stepper
        activeStep={currentStep}
        connectorStyleConfig={{
          activeColor: '#3b82f6',
          completedColor: '#3b82f6',
          size: 2,
        }}
        styleConfig={{
          activeBgColor: '#3b82f6',
          completedBgColor: '#3b82f6',
          activeTextColor: '#FFFFFF',
        }}
      >
        {steps.map((step, index) => (
          <Step
            key={step.id}
            label={step.name}
            style={{
              backgroundColor: index === 5 && currentStep !== 5 && '#f2d268',
            }}
          />
        ))}
      </Stepper>
      <div className="p-4 mt-2 border rounded-lg">
        {currentStep === 0 && (
          <ProdRequestIntro currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
        {currentStep === 1 && (
          <OrganizationEntitySearch
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            otp_record={otp_record}
            setOTPRecord={setOTPRecord}
          />
        )}
        {currentStep === 2 && (
          <OTPVerificationOrganization
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            otp_record={otp_record}
          />
        )}
        {currentStep === 3 && (
          <EntityDetails currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
        {currentStep === 4 && (
          <Confirmation currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
        {currentStep === 5 && <RequestCredentialsForm />}
      </div>
    </div>
  )
}

export default OrganizationRegistrationStepper
