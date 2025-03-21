import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useOTP } from '@src/hooks/useOTP'
import OTPVerification from '@src/components/OTPVerification'
import { CCard, CCardFooter } from '@coreui/react'

const OTPVerificationPassword = ({ onNext, userDataFromCR, forgotPasswordError }) => {
  const navigate = useNavigate()
  const { sendHixgateOtp, validateHixgateOtp } = useOTP()

  // Extract and mask phone number
  const phone = userDataFromCR?.phone ?? ''
  const phoneNumberObject = { phoneNumber: phone.startsWith('0') ? `254${phone.slice(1)}` : phone }

  // Handle OTP success
  const handleSuccess = () => {
    onNext()
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl p-6 border-transparent bg-gray-100" color="light">
        <OTPVerification
          sendOtp={sendHixgateOtp}
          verifyOtp={validateHixgateOtp}
          phoneNumberObject={phoneNumberObject}
          onSuccess={handleSuccess}
        />

        {forgotPasswordError && (
          <div className="bg-red-400 p-2 text-center text-sm border-0 text-white">
            {forgotPasswordError}
          </div>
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
      </CCard>
    </div>
  )
}

export default React.memo(OTPVerificationPassword)
