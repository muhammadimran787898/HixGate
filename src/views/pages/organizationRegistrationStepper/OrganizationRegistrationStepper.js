import React, { useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import 'tailwindcss/tailwind.css'
import OrganizationEntitySearch from '../../../components/OrganizationEntitySearch'
import OTPVerificationOrganization from '../../../components/OTPVerificationOrganization'
import EntityDetails from '../../../components/EntityDetails'
import Confirmation from '../../../components/Confirmation'
import { extractUserError } from '../../../components/ExractErrors'
import { toastNotification } from '../../../components/ToastNotifications'
import axios from 'axios'

const steps = [
  { id: 1, name: 'Find Organization' },
  { id: 2, name: 'Verify Organization' },
  { id: 3, name: 'Organization Details' },
  { id: 3, name: 'Confirmation' },
]

const CR_USERNAME = import.meta.env.VITE_CR_USERNAME
const CR_PASSWORD = import.meta.env.VITE_CR_PASSWORD
const encodedCredentials = btoa(`${CR_USERNAME}:${CR_PASSWORD}`)

const fetcher = async (url, method = 'POST', body) => {
  // const credentials = btoa('hixgate:ERfgrtghH45UHhtyjuykjfhderergtr')
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${encodedCredentials}`,
    },
  })
  return response.data
}

const OrganizationRegistrationStepper = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [otp_record, setOTPRecord] = useState('')

  const handleSendOtp = async () => {
    const data = {
      // phone: orgDataFromHealthPro.phoneNumber,
      phone: '+254700562291',
    }

    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_CR_BASE_URL}/tiberbu-send-otp`,
        'http://localhost:3001/api/tiberbu-send-otp',
        'POST',
        data,
      )
      console.log('Response:', response)
      toastNotification('OTP Sent successfully', 'success')
      setOTPRecord(response.message.otp_record)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      // setSignupError(errorMessage)
    }
  }

  const handleVerifyOtp = async () => {
    const otp = otpDigits.join('')
    const otpVerificationData = {
      otp_record: otp_record,
      otp: otp,
    }
    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_CR_BASE_URL}/tiberbu-validate-otp`,
        'http://localhost:3001/api/tiberbu-validate-otp',
        'POST',
        otpVerificationData,
      )
      console.log('OTP Verify Response:', response)
      if (response.message.status == 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
        handleNext()
      }
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      // setSignupError(errorMessage)
    }
  }
  const organizationSearchHandler = () => {
    console.log('organization Search Function')
    handleSendOtp()
  }

  const otpVerificationHandler = () => {
    console.log('OTP Verification Function')
  }

  const entityDetailsHandler = () => {
    console.log('Entity Details Function')
  }

  const confirmationHandler = () => {
    console.log('Confirmation Function')
  }

  const handleSubmits = {
    0: organizationSearchHandler,
    1: otpVerificationHandler,
    2: entityDetailsHandler,
    3: confirmationHandler,
  }

  const nextStep = async () => {
    try {
      const result = await handleSubmits[currentStep]()
      console.log('API call result:', result)

      // Move to the next step after a successful API call
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    } catch (error) {
      console.error('API call failed:', error)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const skipStep = () => {
    setCurrentStep(steps.length - 1)
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-2">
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
        }}
      >
        {steps.map((step, index) => (
          <Step key={step.id} label={step.name} subtitle={step.optional} />
        ))}
      </Stepper>
      <div className="p-4 mt-2 border rounded-lg">
        {currentStep === 0 && <OrganizationEntitySearch nextStep={nextStep} skipStep={skipStep} />}
        {currentStep === 1 && (
          <OTPVerificationOrganization nextStep={nextStep} prevStep={prevStep} />
        )}
        {currentStep === 2 && <EntityDetails nextStep={nextStep} prevStep={prevStep} />}
        {currentStep === 3 && <Confirmation prevStep={prevStep} />}
      </div>
      <div className="flex justify-between mt-4">
        <button
          onClick={prevStep}
          className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:text-gray-300"
          disabled={currentStep === 0}
        >
          BACK
        </button>
        <div className="flex space-x-4">
          <button
            onClick={nextStep}
            className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:bg-blue-300"
          >
            {currentStep === steps.length - 1 ? 'CLOSE' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrganizationRegistrationStepper
