import React, { useState, useRef, useEffect } from 'react'
import { CCardBody, CInputGroup, CButton, CFormInput, CCallout } from '@coreui/react'
import { useForm } from 'react-hook-form'
import 'tailwindcss/tailwind.css'
import { toastNotification } from './ToastNotifications'
import { extractUserError } from './ExractErrors'
import { fetcher } from './CustomFetcher'

const PROXY_BASE_URL = import.meta.env.VITE_LOCAL_EXPRESS_PROXY_SERVER_BASE_URL
const OTPVerificationOrganization = ({ currentStep, setCurrentStep, otp_record }) => {
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const inputRefs = useRef([])
  useEffect(() => {
    console.log('otp_record in OTPVerificationOrganization:', otp_record)
  }, [otp_record])

  const {
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleOtpInputChange = (index, value) => {
    if (value && index < otpDigits.length - 1) {
      inputRefs.current[index + 1].focus()
    }
    const newOtpDigits = [...otpDigits]
    newOtpDigits[index] = value
    setOtpDigits(newOtpDigits)
  }

  const handleVerifyOtp = async () => {
    const otp = otpDigits.join('')
    const otpVerificationData = {
      otp_record: otp_record,
      otp: otp,
    }
    console.log(otpVerificationData)
    try {
      const response = await fetcher(
        `${PROXY_BASE_URL}/tiberbu-validate-otp`,
        'POST',
        otpVerificationData,
      )
      console.log('OTP Verify Response:', response)
      if (response.message.status === 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
        setCurrentStep(currentStep + 1)
      } else {
        setError('otp', { type: 'manual', message: 'Invalid OTP' })
      }
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      setError('otp', { type: 'manual', message: errorMessage })
    }
  }

  return (
    <div className="w-full m-auto p-6 rounded-lg">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold">OTP Verification</h2>
        <p className="text-gray-600">
          The One-Time Password (OTP) was sent to the registered organization's official phone
          number for verification.
        </p>
      </div>
      <CCardBody>
        <form onSubmit={handleSubmit(handleVerifyOtp)}>
          <p className="text-center">Please enter the OTP.</p>
          <div className="flex justify-center mb-4 w-1/2 m-auto">
            <CInputGroup className="otp-input-group">
              {otpDigits.map((digit, index) => (
                <CFormInput
                  key={index}
                  className="otp-input m-2 text-center border-2"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpInputChange(index, e.target.value)}
                  ref={(el) => (inputRefs.current[index] = el)}
                />
              ))}
            </CInputGroup>
          </div>
          {errors.otp && (
            <CCallout className="bg-red-400 p-1 text-center text-sm border-0">
              {errors.otp.message}
            </CCallout>
          )}
          <div className="flex justify-end mt-4">
            <CButton className="w-full" type="submit" color="primary">
              Next
            </CButton>
          </div>
        </form>
      </CCardBody>
    </div>
  )
}

export default OTPVerificationOrganization
