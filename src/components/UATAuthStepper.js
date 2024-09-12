import React, { useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import 'tailwindcss/tailwind.css'
import AuthRequestIntro from './AuthRequestIntro'
import UATAuthRequest from './UATAuthRequest'
import Confirmation from './Confirmation'
const steps = [
  // { id: 1, name: 'Intro' },
  // { id: 2, name: 'Authentication Request' },
  // { id: 3, name: 'Confirmation' },
]

const UATAuthStepper = () => {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <div className="w-full mx-auto mt-2">
      {/* <Stepper
        activeStep={currentStep}
        connectorStyleConfig={{
          activeColor: '#3b82f6',
          completedColor: '#3b82f6',
          size: 2,
        }}
        styleConfig={{
          activeBgColor: '#176BB1',
          completedBgColor: '#176BB1',
        }}
      >
        {steps.map((step) => (
          <Step key={step.id} label={step.name} />
        ))}
      </Stepper> */}
      <div className="p-4 mt-2 border rounded-lg">
        {/* {currentStep === 0 && ( */}
        {/* <AuthRequestIntro currentStep={currentStep} setCurrentStep={setCurrentStep} /> */}
        <AuthRequestIntro currentStep={currentStep} setCurrentStep={setCurrentStep} />
        {/* )} */}
        {/* {currentStep === 1 && (
          <UATAuthRequest currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )}
        {currentStep === 2 && (
          <Confirmation currentStep={currentStep} setCurrentStep={setCurrentStep} />
        )} */}
      </div>
    </div>
  )
}

export default UATAuthStepper
