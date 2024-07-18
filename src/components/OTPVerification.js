import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CFormText,
  CCardFooter,
  CInputGroup,
  CFormInput,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { cilScreenSmartphone, cilCheckCircle } from '@coreui/icons'
import 'tailwindcss/tailwind.css'

const OTPVerification = ({ onNext }) => {
  const navigate = useNavigate()

  const [otpDigits, setOtpDigits] = useState(['', '', '', ''])
  const [buttonText, setButtonText] = useState('Send OTP')
  const [otpSent, setOtpSent] = useState(false)

  // Function to handle change in OTP input
  const handleOtpInputChange = (index, value) => {
    const newOtpDigits = [...otpDigits]
    newOtpDigits[index] = value
    setOtpDigits(newOtpDigits)
  }

  // Function to handle form submission
  const handleSubmit = (e) => {
    if (buttonText == 'Send OTP') {
      const otpCode = e.target.value
      e.preventDefault()

      console.log('Submitted OTP:', otpCode)
      setOtpSent(true)

      setButtonText('Submit')
    } else {
      onNext()
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <CCard className="w-full max-w-md p-6 shadow-lg rounded-lg">
        <CCardHeader className="text-center mb-4">
          <h2 className="text-2xl font-bold text-blue-700">OTP Verification</h2>
          <p className="text-gray-600">
            The One-Time Password (OTP) will be sent to your registered phone number.
          </p>
        </CCardHeader>
        <CCardBody>
          <div className="flex items-center justify-evenly border border-blue-300 p-4 rounded-lg mb-6">
            <div className="flex align-middle  bg-blue-200 rounded-full p-2 ">
              <CIcon
                icon={cilScreenSmartphone}
                width={20}
                style={{ '--ci-primary-color': 'blue' }}
              />
            </div>
            <div>
              <p className="text-blue-700 font-semibold">Send code to this number</p>
              <p className="text-gray-700">+254 721615662</p>
            </div>
            <div className="flex align-middle  bg-blue-200 rounded-full p-2 ">
              <CIcon icon={cilCheckCircle} width={20} style={{ '--ci-primary-color': 'blue' }} />
            </div>
          </div>

          {/* OTP Input */}
          <form onSubmit={handleSubmit}>
            {!otpSent ? (
              <p>Click below to send OTP to your registered mobile number.</p>
            ) : (
              <>
                <p>Please enter the OTP sent to your mobile number.</p>
                <div className="flex justify-center mb-4">
                  <CInputGroup className="otp-input-group">
                    {otpDigits.map((digit, index) => (
                      <CFormInput
                        key={index}
                        className="otp-input m-2 text-center border-2"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpInputChange(index, e.target.value)}
                      />
                    ))}
                  </CInputGroup>
                </div>
              </>
            )}

            {/* Button to Submit OTP */}
            <div className="text-center">
              <CButton type="submit" color="primary" className="w-full py-2">
                {buttonText}
              </CButton>
            </div>
          </form>

          <CCardFooter className="text-center mt-4">
            <p className="text-gray-600">
              Already have an account?{' '}
              <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/login')}>
                Sign In
              </span>
            </p>
          </CCardFooter>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default OTPVerification
