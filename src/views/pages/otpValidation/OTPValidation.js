import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authAtoms } from '@src/state/atoms/authAtoms'
import { useAtom } from 'jotai'
import { useFetchCurrentUserDetails } from '@src/hooks/useApiHooks'
import { useOTP } from '@src/hooks/useOTP'
import { getCookie, setCookie } from '@src/utils/CookieUtils'
import maskData from '@src/components/DataMasking'
import OTPVerification from '@src/components/OTPVerification'

const OTPValidation = () => {
  const { currentUserEmailAtom } = authAtoms
  const navigate = useNavigate()

  const { sendHixgateOtp, validateHixgateOtp } = useOTP()
  const [currentUserEmail] = useAtom(currentUserEmailAtom)
  const { userDetails } = useFetchCurrentUserDetails(currentUserEmail)

  // Extract and mask phone number
  const phone = userDetails?.phone ?? ''
  // const phone = userDetails?.phone ?? '0700562291'
  const phoneNumberObject = {
    phoneNumber: phone.startsWith('0') ? `254${phone.slice(1)}` : phone,
  }

  // Redirect if user is already logged in
  React.useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }

    if (!currentUserEmail) {
      navigate('/login')
    }
  }, [navigate, currentUserEmail])

  // Handle successful OTP verification
  const handleSuccess = () => {
    setCookie('loggedInUsername', currentUserEmail.split('@')[0], 60 / 60)
    setCookie('loggedInUserEmail', currentUserEmail, 60 / 60)
    navigate('/control-tower')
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

          <div className="flex justify-center items-center m-auto min-h-screen bg-gray-100 p-3">
            <OTPVerification
              sendOtp={sendHixgateOtp}
              verifyOtp={validateHixgateOtp}
              phoneNumberObject={phoneNumberObject}
              onSuccess={handleSuccess}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default OTPValidation
