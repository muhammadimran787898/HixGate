import React, { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useFrappeAuth } from 'frappe-react-sdk'
import {} from '@src/state/atoms/index'

import UndrawLogin from '../../../assets/undraw/undraw_login_re_4vu2.svg'
import { useSetAtom } from 'jotai'

import { getCookie, setCookie } from '@src/utils/CookieUtils'

import { extractLoginError } from '@src/utils/ExractErrors'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import { authAtoms } from '@src/state/atoms/authAtoms'
import PasswordToggleButton from '@src/components/PasswordToggleButton'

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
import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import 'tailwindcss/tailwind.css'
import maskData from '@src/components/DataMasking'
import { extractUserError } from '@src/utils/ExractErrors'
import TimeoutCountdown from '@src/components/TimeoutCountdown'
import { useOTP } from '@src/hooks/useOTP'

const OTPValidation = () => {
  const [loginError, setLoginError] = useState('')
  const { currentUserEmailAtom } = authAtoms
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', ''])
  const [otpSent, setOtpSent] = useState(false)
  const [otp_record, setOTPRecord] = useState('')
  const { sendHixgateOtp, validateHixgateOtp, isLoading: otpLoading, otpError: error } = useOTP()

  //   const phone = userDataFromCR.phone
  //   const phoneNumberObject = { phoneNumber: phone }
  //   const userPhoneNumber = maskData(phoneNumberObject).phoneNumber
  const userPhoneNumber = '03052678839'

  const inputRefs = useRef([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [customError, setCustomError] = useState('')
  const navigate = useNavigate()
  const setCurrentUserEmail = useSetAtom(currentUserEmailAtom)

  // ------------------------- USING FRAPPE AUTH -------------------------
  const { login } = useFrappeAuth()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }
  }, [navigate])

  const loginHandler = (data) => {
    setIsLoading(true)
    login({ username: data.username, password: data.password })
      .then(() => {
        setCookie('loggedInUsername', data.username.split('@')[0])
        setCookie('loggedInUserEmail', data.username)
        na('/control-tower')
        setCurrentUserEmail(data.username)
      })
      .catch((err) => {
        const extractederror = extractLoginError(err)
        setCustomError(extractederror)
        setLoginError(err)
      })
      .finally(() => {
        setIsLoading(false)
        reset()
      })
  }

  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const handleOtpInputChange = (index, value) => {
    if (value && index < otpDigits.length - 1) {
      inputRefs.current[index + 1].focus()
    }
    const newOtpDigits = [...otpDigits]
    newOtpDigits[index] = value
    setOtpDigits(newOtpDigits)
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
      toastNotification('OTP Sent successfully', 'success')
      setOTPRecord(response.message.otp_record)
      setOtpSent(true)
      setResendOtp(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      //   setForgotPasswordError(errorMessage)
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
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      //   setForgotPasswordError(errorMessage)
      onNext()
    } finally {
      setIsLoading(false)
    }
    // setOtpSent(false)
  }

  const [resendOtp, setResendOtp] = useState(false)
  const handleExpire = () => {
    setResendOtp(true)
  }

  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center bg-gray-100 p-0 shadow-lg w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex bg-black flex-wrap  h-full w-2/3  text-center text-white"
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
                    <CIcon
                      icon={cilCheckCircle}
                      width={20}
                      style={{ '--ci-primary-color': 'blue' }}
                    />
                  </div>
                </div>

                {/* OTP Input */}
                {/* {otpSent ? ( */}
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

                  {/* {forgotPasswordError && (
                      <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                        {forgotPasswordError}
                      </CCallout>
                    )} */}
                </form>
                {/* ) : ( */}
                {/* <form onSubmit={handleSubmit(handleSendOtp)}>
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
                </form> */}
                {/* )} */}

                {/* <CCardFooter className="text-center mt-4 border-transparent bg-gray-100">
                  <p className="text-gray-600">
                    Already have an account?{' '}
                    <span className="text-blue-600 cursor-pointer">
                      <Link to="/login" className="mx-2 text-base">
                        Sign In
                      </Link>
                    </span>
                  </p>
                </CCardFooter> */}
              </CCardBody>
            </CCard>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OTPValidation
