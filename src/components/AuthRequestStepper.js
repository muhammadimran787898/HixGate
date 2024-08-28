import React, { useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import 'tailwindcss/tailwind.css'
import Confirmation from './Confirmation'
import RequestCredentialsForm from './CredentialsRequestForm'
import ProdRequestIntro from './ProdRequestIntro'
import PrerequisitesChecklist from './PrerequisitesChecklist'

const steps = [
  { id: 1, name: 'Intro' },
  { id: 2, name: 'Prerequisites Checklist' },
  { id: 3, name: 'Authorization Request' },
  { id: 4, name: 'Confirmation' },
]

const AuthRequestStepper = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [otp_record, setOTPRecord] = useState('')

  return (
    <div className="w-full sm:w-5/6 md:w-4/5 lg:w-5/6 xl:w-5/6 mx-auto mt-2">
      <Stepper
        activeStep={currentStep}
        connectorStyleConfig={{
          activeColor: '#176BB1',
          completedColor: '#3b82f6',
          size: 2,
        }}
        styleConfig={{
          activeBgColor: '#176BB1',
          completedBgColor: '#176BB1',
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
          <PrerequisitesChecklist currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
        {currentStep === 2 && (
          <RequestCredentialsForm currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}

        {currentStep === 3 && (
          <Confirmation currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
      </div>
    </div>
  )
}

export default AuthRequestStepper
