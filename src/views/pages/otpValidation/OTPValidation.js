// React Imports
import React, { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'

// Coreui imports
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CInputGroup,
  CFormInput,
  CSpinner,
} from '@coreui/react'
import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import 'tailwindcss/tailwind.css'

// CustomHooks
import { useOTP } from '@src/hooks/useOTP'
import { useFetchCurrentUserDetails } from '@src/hooks/useApiHooks'
import { authAtoms } from '@src/state/atoms/authAtoms'
import { useAtom } from 'jotai'

// Cookies
import { getCookie, setCookie } from '@src/utils/CookieUtils'

// Components
import TimeoutCountdown from '@src/components/TimeoutCountdown'

// Helpers
import { toastNotification } from '@src/utils/ToastNotifications'
import maskData from '@src/components/DataMasking'
import { extractUserError } from '@src/utils/ExractErrors'

const OTPValidation = () => {
  const { currentUserEmailAtom } = authAtoms

  const navigate = useNavigate()
  const inputRefs = useRef([])
  const { handleSubmit } = useForm()

  // CustomHooks
  const { sendHixgateOtp, validateHixgateOtp, sendWhatsappOtp, validateWhatsappOtp } = useOTP()
  const [currentUserEmail] = useAtom(currentUserEmailAtom)
  const { userDetails } = useFetchCurrentUserDetails(currentUserEmail)

  // States
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const [otp_record, setOTPRecord] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [resendOtp, setResendOtp] = useState(false)

  // OTP Channel States
  const [showAlternatives, setShowAlternatives] = useState(false)
  const [alternativeMethodLoading, setAlternativeMethodLoading] = useState('')

  // Obtaining Phone
  const phone = userDetails?.phone ?? ''
  const phoneNumberObject = {
    phoneNumber: phone.startsWith('0') ? `254${userDetails?.phone.slice(1)}` : phone,
  }
  const userPhoneNumber = maskData(phoneNumberObject).phoneNumber

  // Effect to show alternative methods after 15 sec delay
  useEffect(() => {
    if (!showAlternatives && !resendOtp) {
      const timer = setTimeout(() => {
        setShowAlternatives(true)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showAlternatives, resendOtp])

  // Side Effect code
  useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }

    if (!currentUserEmail) {
      navigate('/login')
    }
  }, [navigate])

  useEffect(() => {
    if (currentUserEmail && userPhoneNumber) {
      handleSendOtp()
    }
  }, [userPhoneNumber])

  // Functions

  // Handler for WhatsApp OTP delivery
  const handleWhatsappOtp = async () => {
    setAlternativeMethodLoading('whatsapp')
    const data = {
      phone: phoneNumberObject?.phoneNumber,
    }

    try {
      await sendWhatsappOtp(data)
      toastNotification('OTP sent via WhatsApp', 'success')
      setShowAlternatives(false)
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setAlternativeMethodLoading('')
    }
  }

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

  const handleSendOtp = async () => {
    setIsLoading(true)
    setShowAlternatives(false) // whatsapp otp

    const data = {
      phone: phoneNumberObject?.phoneNumber,
    }

    try {
      const response = await sendHixgateOtp(data)
      toastNotification('OTP sent to this number', 'success')
      setOTPRecord(response.message.otp_record)
      setResendOtp(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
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
      const response = await validateHixgateOtp(otpVerificationData, false)
      if (response.message.status === 'Valid') {
        // setting cookies and navigate to control-tower
        setCookie('loggedInUsername', currentUserEmail.split('@')[0], 15 / 60)
        setCookie('loggedInUserEmail', currentUserEmail, 15 / 60)

        navigate('/control-tower')
      }
      if (response.message.status === 'error') {
        const errorMessage = extractUserError(response)
        toastNotification(`Failed to validate OTP: ${errorMessage}`, 'error')
      }
      resetOtpDigits()
    } catch (error) {
      const errorMessage = extractUserError(error)
      toastNotification(`Failed to validate OTP: ${errorMessage}`, 'error')
      resetOtpDigits()
    } finally {
      setIsLoading(false)
    }
  }

  const handleExpire = () => {
    setResendOtp(true)
    setShowAlternatives(false) // whatsapp otp
  }

  const resetOtpDigits = () => {
    setOtpDigits(['', '', '', '', ''])
  }

  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-start items-center h-full text-center">
        <div className="flex justify-start items-center bg-gray-100 p-0 shadow-lg w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex bg-black h-full w-2/3 text-white"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              opacity: 0.95,
            }}
          >
            <div className="m-auto  content-center w-1/2 cursor-pointer">
              <Link to="/">
                {' '}
                <p className="text-6xl my-4  uppercase font-bold leading-snug ">
                  <span className="text-blue-400">AFYALINK </span> API GATEWAY
                </p>
                <p className="text-xl m-4">
                  Accelerate Connectivity of your health facility to the digital superhighway with
                  Developer-First HIE APIs
                </p>
              </Link>
            </div>
          </div>

          {/* -------------OTP PROCESS ----------------- */}

          <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
            <CCard className="w-full max-w-xl p-6 border-transparent bg-gray-100" color="light">
              <CCardHeader className="bg-gray-100  text-center mb-4">
                <h2 className="text-2xl font-bold text-blue-700">OTP Validation</h2>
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
                    <CIcon
                      icon={cilCheckCircle}
                      width={20}
                      style={{ '--ci-primary-color': 'blue' }}
                    />
                  </div>
                </div>

                {/* OTP Input */}
                <form onSubmit={handleSubmit(handleVerifyOtp)}>
                  {!resendOtp ? (
                    <div>
                      <p className="text-gray-600">
                        Please enter the OTP sent to your mobile number.
                      </p>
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
                      {/* ALTERNATIVE OTP CHANNEL */}
                      {showAlternatives && !resendOtp && (
                        <div className="mt-4 mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <p className="text-blue-800 font-medium mb-3">
                            Haven't received the OTP?
                          </p>
                          <p className="text-blue-600 text-sm mb-4">
                            Choose an alternative method to receive your code:
                          </p>
                          <div className="flex justify-center space-x-6">
                            <button
                              type="button"
                              onClick={handleWhatsappOtp}
                              disabled={alternativeMethodLoading === 'whatsapp'}
                              className="flex items-center px-4 py-2 bg-white border border-blue-300 rounded-md text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-50"
                            >
                              {alternativeMethodLoading === 'whatsapp' ? (
                                <CSpinner size="sm" className="mr-2" />
                              ) : (
                                <>
                                  <svg
                                    className="w-5 h-5 mr-2"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                  </svg>
                                  WhatsApp
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              // onClick={handleEmailOtp}
                              disabled={alternativeMethodLoading === 'email'}
                              className="flex items-center px-4 py-2 bg-white border border-blue-300 rounded-md text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors disabled:opacity-50"
                            >
                              {alternativeMethodLoading === 'email' ? (
                                <CSpinner size="sm" className="mr-2" />
                              ) : (
                                <>
                                  <svg
                                    className="w-5 h-5 mr-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                  </svg>
                                  Email
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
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
                        <CButton
                          type="submit"
                          color="primary"
                          className="w-full py-2"
                          disabled={otpDigits.join('').length !== otpDigits.length}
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
                </form>
              </CCardBody>
            </CCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OTPValidation
