import React, { useState, useRef, useEffect } from 'react'
import {
  CCard,
  CCardBody,
  CButton,
  CInputGroup,
  CFormInput,
  CSpinner,
  CCardHeader,
} from '@coreui/react'
import TimeoutCountdown from '@src/components/TimeoutCountdown'
import { toastNotification } from '@src/utils/ToastNotifications'
import { extractUserError } from '@src/utils/ExractErrors'
import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import maskData from './DataMasking'

const OTPVerification = ({
  sendOtp,
  verifyOtp,
  phoneNumberObject,
  otpLength = 5,
  onSuccess,
  resendText = 'Resend OTP',
  verificationText = 'Verify OTP',
  autoSendCode = true,
  otp_record = '',
  showPhone = true,
  resendTime = 3,
  fullWidth = false, // Controls width
  backgroundStyle = 'bg-gray-100', // Default background
  headingColor = 'text-blue-700', // New prop for heading color
}) => {
  const inputRefs = useRef([])
  const [otpDigits, setOtpDigits] = useState(Array(otpLength).fill(''))
  const [otpRecord, setOtpRecord] = useState(otp_record)
  const [isLoading, setIsLoading] = useState(false)
  const [isPhoneNumberRetrieved, setIsPhoneNumberRetrieved] = useState(false)
  const [resendOtp, setResendOtp] = useState(false)
  const [showAlternatives, setShowAlternatives] = useState(false)
  const [alternativeMethodLoading, setAlternativeMethodLoading] = useState(null)

  const userPhoneNumber = maskData(phoneNumberObject).phoneNumber

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  useEffect(() => {
    if (phoneNumberObject?.phoneNumber && autoSendCode) {
      setIsPhoneNumberRetrieved(true)
      handleSendOtp()
    }
  }, [phoneNumberObject.phoneNumber])

  // Show alternative methods after 10 seconds
  useEffect(() => {
    if (!showAlternatives && !resendOtp) {
      const timer = setTimeout(() => {
        setShowAlternatives(false) // Change this to true to show whatsapp otp option
      }, 10000)
      return () => clearTimeout(timer)
    }
  }, [showAlternatives, resendOtp])

  const handleOtpInputChange = (index, value) => {
    const newOtpDigits = [...otpDigits]
    newOtpDigits[index] = value
    setOtpDigits(newOtpDigits)

    if (value && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus()
    } else if (!value && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSendOtp = async (mode = 'sms') => {
    setIsLoading(true)
    setAlternativeMethodLoading(mode)
    setShowAlternatives(false)

    try {
      const response = await sendOtp({ phone: phoneNumberObject.phoneNumber, mode })
      setOtpRecord(response.message.otp_record)
      toastNotification(`OTP sent successfully via ${mode.toUpperCase()}`, 'success')
      setResendOtp(false)
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
      setAlternativeMethodLoading(null)
    }
  }

  const handleVerifyOtp = async () => {
    setIsLoading(true)
    const otp = otpDigits.join('')
    try {
      const response = await verifyOtp({ otp_record: otpRecord, otp })
      if (response.message?.status === 'Valid') {
        onSuccess()
      } else {
        toastNotification('Invalid OTP, please try again.', 'error')
        resetOtpDigits()
      }
    } catch (error) {
      toastNotification('Failed to verify OTP', 'error')
      resetOtpDigits()
    } finally {
      setIsLoading(false)
    }
  }

  const resetOtpDigits = () => {
    setOtpDigits(Array(otpLength).fill(''))
  }

  const handleExpire = () => {
    setResendOtp(true)
    setShowAlternatives(false)
  }

  if (!isPhoneNumberRetrieved) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex justify-center items-center h-64 space-x-3">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#176BB1]"></div>
          <p className="text-gray-600 text-lg font-medium">Retrieving your phone number...</p>
        </div>
      </div>
    )
  }

  return (
    <CCard
      className={`p-6 border-transparent ${backgroundStyle} ${
        fullWidth ? 'w-full' : 'w-full max-w-xl'
      }`} // Apply full width and background style dynamically
    >
      <CCardHeader className={`${backgroundStyle} text-center mb-4`}>
        <h2 className={`text-2xl font-bold ${headingColor}`}>OTP Validation</h2>
        <p className="text-gray-600">
          The One-Time Password (OTP) will be sent to your registered phone number for verification.
        </p>
      </CCardHeader>
      <CCardBody>
        {showPhone && (
          <div className="flex items-center justify-evenly border-1 border-blue-500 p-4 rounded-lg mb-6">
            <div className="flex align-middle bg-blue-200 rounded-full p-2">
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
                <p className="text-blue-700 font-semibold">OTP code sent to this number</p>
              )}
              <p className="text-gray-700">{userPhoneNumber}</p>
            </div>
            <div className="flex align-middle bg-blue-200 rounded-full p-2">
              <CIcon icon={cilCheckCircle} width={20} style={{ '--ci-primary-color': 'blue' }} />
            </div>
          </div>
        )}
        <div className="flex justify-center mb-4">
          <CInputGroup>
            {otpDigits.map((digit, index) => (
              <CFormInput
                key={index}
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpInputChange(index, e.target.value)}
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-12 h-12 mx-1 text-center border-2 border-blue-500 rounded-md text-xl"
              />
            ))}
          </CInputGroup>
        </div>

        {/* Alternative Methods */}
        {showAlternatives && !resendOtp && (
          <div className="mt-4 mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 font-medium mb-3">Haven't received the OTP?</p>
            <p className="text-blue-600 text-sm mb-4">
              Choose an alternative method to receive your code:
            </p>
            <div className="flex justify-center space-x-6">
              <button
                type="button"
                onClick={() => handleSendOtp('whatsapp')}
                disabled={alternativeMethodLoading === 'whatsapp'}
                className="flex items-center px-4 py-2 bg-white border border-blue-300 rounded-md text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-50"
              >
                {alternativeMethodLoading === 'whatsapp' ? (
                  <CSpinner size="sm" className="mr-2" />
                ) : (
                  'WhatsApp'
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSendOtp('email')}
                disabled={alternativeMethodLoading === 'email'}
                className="flex items-center px-4 py-2 bg-white border border-blue-300 rounded-md text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-50"
              >
                {alternativeMethodLoading === 'email' ? (
                  <CSpinner size="sm" className="mr-2" />
                ) : (
                  'Email'
                )}
              </button>
            </div>
          </div>
        )}

        <div>
          {resendOtp ? (
            <>
              <p className="text-gray-600 mb-2 text-center">Click below to resend OTP.</p>
              <CButton color="primary" className="w-full py-2" onClick={() => handleSendOtp('sms')}>
                {isLoading ? <CSpinner size="sm" variant="grow" /> : resendText}
              </CButton>
            </>
          ) : (
            <>
              <CButton
                color="primary"
                className="w-full py-2"
                onClick={handleVerifyOtp}
                disabled={otpDigits.join('').length !== otpLength}
              >
                {isLoading ? <CSpinner size="sm" variant="grow" /> : verificationText}
              </CButton>
              <div className="mt-3 text-center">
                <p>Haven't received the OTP?</p>
                <TimeoutCountdown initialMinutes={resendTime} onExpire={handleExpire} />
              </div>
            </>
          )}
        </div>
      </CCardBody>
    </CCard>
  )
}

export default React.memo(OTPVerification)
