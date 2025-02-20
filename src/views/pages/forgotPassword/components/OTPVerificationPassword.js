import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toastNotification } from '@src/utils/ToastNotifications'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CCardFooter,
  CInputGroup,
  CFormInput,
  CCallout,
  CSpinner,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { useForm } from 'react-hook-form'
import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import 'tailwindcss/tailwind.css'
import maskData from '@src/components/DataMasking'
import { extractUserError } from '@src/utils/ExractErrors'
import TimeoutCountdown from '@src/components/TimeoutCountdown'
import { useOTP } from '@src/hooks/useOTP'
const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const OTPVerificationPassword = ({
  onNext,
  userDataFromCR,
  setForgotPasswordError,
  forgotPasswordError,
}) => {
  const phone = userDataFromCR.phone ?? ''
  const phoneNumberObject = { phoneNumber: phone.startsWith('0') ? `254${phone.slice(1)}` : phone }
  const userPhoneNumber = maskData(phoneNumberObject).phoneNumber
  const inputRefs = useRef([])
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const [otpSent, setOtpSent] = useState(false)
  const [otp_record, setOTPRecord] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { sendHixgateOtp, validateHixgateOtp, isLoading: otpLoading, otpError: error } = useOTP()

  // Focus the first input when the form loads
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleOtpInputChange = (index, value) => {
    const newOtpDigits = [...otpDigits]
    newOtpDigits[index] = value
    setOtpDigits(newOtpDigits)
    if (!value) {
      inputRefs.current[index - 1].focus()
    }
    if (value && index < otpDigits.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }

  // console.log(userDataFromCR)
  const handleSendOtp = async () => {
    setIsLoading(true)

    const data = {
      phone: userDataFromCR.phone,
      // phone: '+254700562291',
    }

    try {
      const response = await sendHixgateOtp(data)
      // console.log('Response:', response)
      toastNotification('OTP sent to this number', 'success')
      setOTPRecord(response.message.otp_record)
      setOtpSent(true)
      setResendOtp(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      setForgotPasswordError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    setIsLoading(true)
    const otp = otpDigits.join('')
    const otpVerificationData = {
      otp_record: otp_record,
      otp: otp,
    }
    try {
      const response = await validateHixgateOtp(otpVerificationData)
      console.log('response  validateHixgateOTP', response)
      if (response.message.status === 'Valid') {
        // toastNotification('OTP Verification Successful', 'success')
        onNext()
      }
      if (response.message.status === 'error') {
        const errorMessage = extractUserError(response)
        toastNotification(`Failed to validate OTP: ${errorMessage}`, 'error')
      }
      resetOtpDigits()
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      toastNotification(`Failed to validate OTP: ${errorMessage}`, 'error')
      setForgotPasswordError(errorMessage)
      resetOtpDigits()
    } finally {
      setIsLoading(false)
    }
    // setOtpSent(false)
  }

  const [resendOtp, setResendOtp] = useState(false)
  const handleExpire = () => {
    setResendOtp(true)
  }

  const resetOtpDigits = () => {
    setOtpDigits(['', '', '', '', ''])
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl p-6 border-transparent bg-gray-100" color="light">
        <CCardHeader className="bg-gray-100  text-center mb-4">
          <h2 className="text-2xl font-bold text-blue-700">OTP Verification</h2>
          <p className="text-gray-600">
            The One-Time Password (OTP) will be sent to your registered phone number for
            verification.
          </p>
        </CCardHeader>
        <CCardBody>
          <div className="flex items-center justify-evenly border-1 border-blue-500 p-4 rounded-lg mb-6">
            <div className="flex align-middle  bg-blue-200 rounded-full p-2 ">
              <CIcon
                icon={cilScreenSmartphone}
                width={20}
                style={{ '--ci-primary-color': 'blue' }}
              />
            </div>
            <div>
              {resendOtp ? (
                <p className="text-blue-700 font-semibold">Resend code to this number</p>
              ) : (
                <p className="text-blue-700 font-semibold">Send code to this number</p>
              )}
              <p className="text-gray-700">{userPhoneNumber}</p>
            </div>
            <div className="flex align-middle  bg-blue-200 rounded-full p-2 ">
              <CIcon icon={cilCheckCircle} width={20} style={{ '--ci-primary-color': 'blue' }} />
            </div>
          </div>

          {/* OTP Input */}
          {otpSent ? (
            <form onSubmit={handleSubmit(handleVerifyOtp)}>
              {!resendOtp ? (
                <div>
                  <p className="text-gray-600">Please enter the OTP sent to your mobile number.</p>
                  <div className="flex justify-center mb-4">
                    <CInputGroup className="otp-input-group">
                      {otpDigits.map((digit, index) => (
                        <CFormInput
                          key={index}
                          maxLength="1"
                          value={digit}
                          onChange={(e) => handleOtpInputChange(index, e.target.value)}
                          ref={(el) => (inputRefs.current[index] = el)}
                          className="w-full p-2 mx-1 text-center  !bg-white dark:!bg-white !text-gray-800 dark:!text-gray-800 border-1 border-blue-500 rounded-md !placeholder-gray-400 dark:!placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          style={{
                            backgroundColor: 'white',
                            color: '#1f2937',
                            borderColor: '#3b82f6',
                          }}
                        />
                      ))}
                    </CInputGroup>
                  </div>
                </div>
              ) : null}

              <div>
                {resendOtp ? (
                  <div>
                    <p className="mb-2 text-gray-600">
                      Click below to Resend OTP to your registered mobile number.
                    </p>
                    <CButton
                      type="button"
                      onClick={handleSubmit(handleSendOtp)}
                      color="primary"
                      className="w-full py-2"
                    >
                      {isLoading ? (
                        <>
                          <CSpinner
                            size="sm"
                            variant="grow"
                            style={{ width: '1.5rem', height: '1.5rem' }}
                          />
                        </>
                      ) : (
                        'Resend OTP'
                      )}
                    </CButton>
                  </div>
                ) : (
                  <div>
                    <CButton type="submit" color="primary" className="w-full py-2">
                      {isLoading ? (
                        <>
                          <CSpinner
                            size="sm"
                            variant="grow"
                            style={{ width: '1.5rem', height: '1.5rem' }}
                          />
                        </>
                      ) : (
                        'Submit'
                      )}
                    </CButton>

                    <div className="mt-3 text-center w-full">
                      <p>
                        Haven&apos;t received <span className="font-bold">OTP</span>
                      </p>
                      <TimeoutCountdown
                        initialMinutes={3}
                        textBeforeCountdownClock="Resend in "
                        onExpire={handleExpire}
                      />
                    </div>
                  </div>
                )}
              </div>

              {forgotPasswordError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {forgotPasswordError}
                </CCallout>
              )}
            </form>
          ) : (
            <form onSubmit={handleSubmit(handleSendOtp)}>
              <p className="mb-2 text-gray-600">
                Click below to send OTP to your registered mobile number.
              </p>

              <CButton type="submit" color="primary" className="w-full py-2">
                {isLoading ? (
                  <>
                    <CSpinner
                      size="sm"
                      variant="grow"
                      style={{ width: '1.5rem', height: '1.5rem' }}
                    />
                  </>
                ) : (
                  'Send OTP'
                )}
              </CButton>
              {forgotPasswordError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {forgotPasswordError}
                </CCallout>
              )}
            </form>
          )}

          <CCardFooter className="text-center mt-4 border-transparent bg-gray-100">
            <p className="text-gray-600">
              Already have an account?{' '}
              <span className="text-blue-600 cursor-pointer">
                <Link to="/login" className="mx-2 text-base">
                  Sign In
                </Link>
              </span>
            </p>
          </CCardFooter>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default React.memo(OTPVerificationPassword)
