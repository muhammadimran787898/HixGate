<<<<<<< HEAD
import '../../../Customcss.css'
import React, { useState, useEffect } from 'react'
import IdentityVerification from '../IdentityVerification'
import RegistrationInfo from '../../../components/RegistrationInfo'
import OTPVerification from '../../../components/OTPVerification'
import RegistrationConfirmation from '../../../components/RegistrationConfirmation'
import RedirectToAfyangu from '../../../components/RedirectToAfyangu'
import { getCookie } from '@src/components/Cookies'
import { useNavigate } from 'react-router-dom'
import DynamicProcess from '@src/utils/Dynamicformhandling'

const SignupForm = () => {
  const [signupError, setSignupError] = useState('')
  const [userDataFromCR, setUserDataFromCR] = useState({
    first_name: 'Samantha',
    middle_name: 'Chumantha',
    last_name: 'Klamintha',
    email: 'britishsaman@mail.com',
    phoneNumber: '+254700562291',
    gender: 'Female',
    identification_type: 'National ID',
    identification_number: '12345678',
    birth_date: '1995-02-05',
    system: 'samantha system',
    organization: 'samantha org',
  })
=======
import React, { useEffect } from 'react'
import { getCookie } from '@src/components/Cookies'
import RegisterStep from './(component)/registerStep'
import { useNavigate, Link } from 'react-router-dom'

const SignupForm = () => {
>>>>>>> 893b5a1 (optimization & enhanced)
  const navigate = useNavigate()

  useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }
  }, [navigate])

<<<<<<< HEAD
  // Reset step when navigating away or forward/back in the browser
  useEffect(() => {
    const handleBeforeUnload = () => {
      setStep(0)
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  // const nextStep = () => {
  //   setStep(step + 1)
  // }

  // const prevStep = () => {
  //   if (step > 0) {
  //     setStep(step - 1)
  //   }
  // }

  // const renderStep = () => {
  //   switch (step) {
  //     case 0:
  //       return <RegistrationInfo onNext={nextStep} />
  //     case 1:
  //       return (
  //         <IdentityVerification
  //           onNext={nextStep}
  //           onPrev={prevStep}
  //           setUserDataFromCR={setUserDataFromCR}
  //           signupError={signupError}
  //           setSignupError={setSignupError}
  //           step={step}
  //           setStep={setStep}
  //         />
  //       )
  //     case 2:
  //       return (
  //         <OTPVerification
  //           onNext={nextStep}
  //           onPrev={prevStep}
  //           userDataFromCR={userDataFromCR}
  //           signupError={signupError}
  //           setSignupError={setSignupError}
  //         />
  //       )
  //     case 3:
  //       return (
  //         <RegistrationConfirmation
  //           userDataFromCR={userDataFromCR}
  //           setUserDataFromCR={setUserDataFromCR}
  //           signupError={signupError}
  //           setSignupError={setSignupError}
  //         />
  //       )
  //     case 4:
  //       return <RedirectToAfyangu />

  //     default:
  //       return null
  //   }
  // }

=======
>>>>>>> 893b5a1 (optimization & enhanced)
  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center  p-0 shadow-lg w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex flex-wrap h-full max-w-7/12 text-center mx-auto "
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1494621930069-4fd4b2e24a11?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=715&q=80')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              opacity: 0.95,
              width: '70%',
            }}
          >
            <div className="m-auto w-1/2 cursor-pointer ">
              <Link to="/">
                <p className="text-6xl my-4 mx-4 text-white uppercase font-bold leading-snug ">
                  <span className="text-blue-400">AfyaLink</span> PORTAL
                </p>
                <p className="text-lg m-4 text-white">
                  Accelerate Connectivity of your health facility to the digital superhighway with
                  Developer-First HIE APIs
                </p>
              </Link>
            </div>
          </div>
          {/* ------------------- CASTLE REGISTRATION PROCESS -------------------*/}
          <div
            id="registrationProcess"
            className="p-0 xl:w-1/2 lg:w:1/2 w-5/6 max-h-screen overflow-auto"
          >
            <RegisterStep />
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignupForm
