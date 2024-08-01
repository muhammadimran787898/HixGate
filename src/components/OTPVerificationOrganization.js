import React, { useState, useRef, useEffect } from 'react'
import useSWR from 'swr'
import { CCardBody, CInputGroup, CButton, CFormInput, CCallout } from '@coreui/react'
import { useForm } from 'react-hook-form'
import 'tailwindcss/tailwind.css'
import { toastNotification } from './ToastNotifications'
import { extractUserError } from './ExractErrors'
import axios from 'axios'
import { useAtom } from 'jotai'
import { facilityCodeAtom, facilityDataAtom } from './atoms/Atoms'

const OTPVerificationOrganization = ({ currentStep, setCurrentStep, otp_record }) => {
  const [facilityCode] = useAtom(facilityCodeAtom)
  const [, setFacilityData] = useAtom(facilityDataAtom)
  const [isVerified, setIsVerified] = useState(false)
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const inputRefs = useRef([])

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

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_FRAPPE_HEALTHPRO_BASE_URL}/api/method/healthpro.api.lib.validate_otp`,
        otpVerificationData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_FRAPPE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_ADMIN_API_SECRET}`,
          },
        },
      )

      console.log('OTP Verify Response:', response)

      if (response.data.message && response.data.message.status === 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
        setIsVerified(true)
      } else {
        const errorMessage = response.data.message.error_message || 'Invalid OTP'
        setError('otp', { type: 'manual', message: errorMessage })
      }
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      setError('otp', { type: 'manual', message: errorMessage })
    }
  }

  const fetcher = (url) =>
    axios
      .get(url, {
        headers: {
          Authorization: `token ${import.meta.env.VITE_FRAPPE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_ADMIN_API_SECRET}`,
        },
      })
      .then((res) => res.data)

  const { data: facilityDetails, error: facilityError } = useSWR(
    isVerified
      ? `${import.meta.env.VITE_FRAPPE_HEALTHPRO_BASE_URL}/api/method/healthpro.api.lib.fetch_organization?facility_code=${facilityCode}`
      : null,
    fetcher,
  )

  console.log(facilityDetails)
  useEffect(() => {
    if (facilityDetails && facilityDetails.message) {
      setFacilityData(facilityDetails)
      toastNotification('Facility details fetched successfully', 'success')
      setCurrentStep(currentStep + 1)
    }
  }, [facilityDetails, setFacilityData, setCurrentStep, currentStep])

  if (facilityError) {
    console.error('Facility Data Not Found:', facilityError)
    const errorMessage = extractUserError(facilityError)
    setError('Facility Data', { type: 'manual', message: errorMessage })
  }

  // const handleVerifyOtp = async () => {
  //   const otp = otpDigits.join('')
  //   const otpVerificationData = {
  //     otp_record: otp_record,
  //     otp: otp,
  //   }

  //   try {
  //     const response = await axios.post(
  //       `${import.meta.env.VITE_FRAPPE_HEALTHPRO_BASE_URL}/api/method/healthpro.api.lib.validate_otp`,
  //       otpVerificationData,
  //       {
  //         headers: {
  //           Authorization: `token ${import.meta.env.VITE_FRAPPE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_ADMIN_API_SECRET}`,
  //         },
  //       },
  //     )

  //     console.log('OTP Verify Response:', response)

  //     if (response.data.message && response.data.message.status === 'Valid') {
  //       toastNotification('OTP Verification Successful', 'success')
  //       setCurrentStep(currentStep + 1)
  //     } else {
  //       const errorMessage = response.data.message.error_message || 'Invalid OTP'
  //       setError('otp', { type: 'manual', message: errorMessage })
  //     }
  //   } catch (error) {
  //     console.error('Failed to verify OTP:', error)
  //     const errorMessage = extractUserError(error)
  //     setError('otp', { type: 'manual', message: errorMessage })
  //   }
  // }

  // const fetch_facility_details = async () => {
  //   try {
  //     const response = await axios.get(
  //       `${import.meta.env.VITE_FRAPPE_HEALTHPRO_BASE_URL}/api/method/healthpro.api.lib.fetch_organization?facility_code=${facilityCode}`,
  //       {
  //         headers: {
  //           Authorization: `token ${import.meta.env.VITE_FRAPPE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_ADMIN_API_SECRET}`,
  //         },
  //       },
  //     )

  //     console.log('OTP Verify Response:', response.message)

  //     if (response.data.message) {
  //       toastNotification('OTP Verification Successful', 'success')
  //       setCurrentStep(currentStep + 1)
  //     } else {
  //       const errorMessage = response.data.message.error_message || 'Invalid Response'
  //       setError('Facility Data', { type: 'manual', message: errorMessage })
  //     }
  //   } catch (error) {
  //     console.error('Facility Data Not Found:', error)
  //     const errorMessage = extractUserError(error)
  //     setError('Facility Data', { type: 'manual', message: errorMessage })
  //   }
  // }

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
              Verify OTP
            </CButton>
          </div>
        </form>
      </CCardBody>
    </div>
  )
}

export default OTPVerificationOrganization

// Now once the verification is successful, i need us to call another endpoint using the fetch_facility_details function . This one will be to fetch the actial facility details of the code that was entered by the user. It will return this object below.
// That means that that faility code entered in step one, should be available to this verification component and other components in this stepper.
// And also, once the OTP is verified AND data is returned by this new API call and stored somewhere in an acessible state to all stepper components: 1. Then and only then can we move to the next step. 2. I need that data to be avilable in the next component and the others after that.
// How can we make that happen. For context, these components are steps in a stepper.
// Here we can useSWR since it is a get request. ALso while the data loads, let us use the spinner we used in the other component before navigating to the next step
