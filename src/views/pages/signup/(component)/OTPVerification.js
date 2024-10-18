import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toastNotification } from '../../../../utils/ToastNotifications'
import { Link } from 'react-router-dom'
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
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import 'tailwindcss/tailwind.css'
import maskData from '../../../../components/DataMasking'
import { extractUserError } from '../../../../utils/ExractErrors'
import TimeoutCountdown from '../../../../components/TimeoutCountdown'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const fetcher = async (url, method = 'POST', body) => {
  // const credentials = btoa('hixgate:ERfgrtghH45UHhtyjuykjfhderergtr')
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
      // Authorization: `Basic ${encodedCredentials}`,
      Authorization: `Bearer ${await generateJWT()}`,
    },
  })
  return response.data
}

const OTPVerification = ({ onNext, userDataFromCR, setSignupError, signupError, setStep }) => {
  const phone = userDataFromCR.phoneNumber
  const phoneNumberObject = { phoneNumber: phone }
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
  const [resendOtp, setResendOtp] = useState(false)

  // Focus the first input when the form loads
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleOtpInputChange = useCallback(
    (index, value) => {
      if (value && index < otpDigits.length - 1) {
        inputRefs.current[index + 1].focus()
      }
      const newOtpDigits = [...otpDigits]
      newOtpDigits[index] = value
      setOtpDigits(newOtpDigits)
    },
    [otpDigits],
  )

  const handleSendOtp = useCallback(async () => {
    setIsLoading(true)
    const data = {
      phone: userDataFromCR.phoneNumber,
      // phone: '+254700562291',
    }

    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/clientregistry/tiberbu-send-otp`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-send-otp`,
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/hie_castle.hie_castle.api.doctype_apis.send_otp`,
        'POST',
        data,
      )
      // console.log('Response:', response)
      toastNotification('OTP Sent successfully', 'success')
      setOTPRecord(response.message.otp_record)
      setOtpSent(true)
      setResendOtp(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [userDataFromCR, setSignupError])

  const handleVerifyOtp = useCallback(async () => {
    setIsLoading(true)
    const otp = otpDigits.join('')
    const otpVerificationData = {
      otp_record: otp_record,
      otp: otp,
    }
    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/clientregistry/tiberbu-validate-otp`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-validate-otp`,
        'POST',
        otpVerificationData,
      )
      // console.log('OTP Verify Response:', response)
      if (response.message.status == 'Valid') {
        toastNotification('OTP Verification Successful', 'success')
        onNext()

        setResendOtp(3)
      }
    } catch (error) {
      console.error('Failed to verify OTP:', error)
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
      onNext()
    } finally {
      setIsLoading(false)
    }
    // setOtpSent(false)
  }, [otpDigits, otp_record, setSignupError, onNext])

  const handleExpire = useCallback(() => {
    setResendOtp(true)
  }, [])

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl p-6 border-transparent bg-gray-100" color="light">
        <CCardHeader className="text-center mb-4 border-transparent bg-gray-100">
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
<<<<<<< HEAD:src/components/OTPVerification.js
                    <p>{`Haven't received <span className="font-bold">OTP</span>`}</p>
=======
                    <p>
                      Haven t received <span className="font-bold">OTP</span>
                    </p>
>>>>>>> 893b5a1 (optimization & enhanced):src/views/pages/signup/(component)/OTPVerification.js
                    <TimeoutCountdown
                      initialMinutes={3}
                      textBeforeCountdownClock="Resend in "
                      onExpire={handleExpire}
                    />
                  </div>
                </div>
              )}
              {signupError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {signupError}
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
              {signupError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {signupError}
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

export default React.memo(OTPVerification)
