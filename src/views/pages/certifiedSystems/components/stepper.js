import React, { useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import Requirementsandstandards from './Requirementsandstandards'
import DocumentsUpload from './UploadDocuments/DocumentsUpload'
import BasicSysteminformation from './BasicSysteminformation'
import Gapsandprovidingaworkplan from './Gapsandprovidingaworkplan'
import Interoperabilitytest from './Interoperabilitytest'
import Certificationanduatcredentials from './Certificationanduatcredentials'

const steps = [
  { id: 1, name: 'Requirements and Standards' },
  { id: 2, name: 'Basic System Information' },
  { id: 3, name: 'Uploading Documentation' },
]

const StepIndicator = () => {
  const [currentStep, setCurrentStep] = useState(0)
  return (
    <>
      <div className="w-full sm:w-5/6 md:w-5/6 lg:w-5/6 xl:w-5/6 mx-auto mt-2">
        <Stepper
          orientation="vertical"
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
              className="flex items-center justify-center !w-10 !h-10"
              style={{
                backgroundColor: index === 5 && currentStep !== 5 && '#f2d268',
                marginTop: -5,
              }}
              onClick={() => {
                setCurrentStep(step.id)
              }}
            />
          ))}
        </Stepper>
      </div>
      <div className="p-2 mt-2 w-5/6 m-auto">
        {currentStep === 0 && (
          <Requirementsandstandards setCurrentStep={setCurrentStep} currentStep={currentStep} />
        )}
        {currentStep === 1 && (
          <BasicSysteminformation setCurrentStep={setCurrentStep} currentStep={currentStep} />
        )}
        {currentStep === 2 && (
          <DocumentsUpload setCurrentStep={setCurrentStep} currentStep={currentStep} />
        )}
      </div>
    </>
  )
}

export default StepIndicator
