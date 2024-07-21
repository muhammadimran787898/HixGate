import '../../../Customcss.css'
import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import IdentityVerification from '../../../components/IdentityVerification'
import RegistrationInfo from '../../../components/RegistrationInfo'
import OTPVerification from '../../../components/OTPVerification'
import RegistrationConfirmation from '../../../components/RegistrationConfirmation'

const SignupForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  // ------------------------- USING FRAPPE AUTH -------------------------

  const [step, setStep] = useState(3)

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

  const nextStep = () => {
    setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return <RegistrationInfo onNext={nextStep} />
      case 1:
        return <IdentityVerification onNext={nextStep} onPrev={prevStep} />
      case 2:
        return <OTPVerification onNext={nextStep} onPrev={prevStep} />
      case 3:
        return <RegistrationConfirmation />

      default:
        return null
    }
  }

  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center dark:bg-gray-100 p-1 rounded-lg shadow-lg xl:w-full w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex bg-black flex-wrap rounded-xl  h-full w-1/2 text-center text-white"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1494621930069-4fd4b2e24a11?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=715&q=80')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              opacity: 0.95,
              width: '100%',
            }}
          >
            <div className="m-auto w-2/3">
              <p className="text-6xl my-4 mx-4 uppercase font-bold leading-snug ">
                CASTLE <span className="text-blue-400">Developer</span> Portal
              </p>
              <p className="text-lg m-4">
                Empowering Healthcare Innovation! <br /> We are committed to fostering the future of
                healthcare technology by providing seamless access to national health registries.
              </p>
            </div>
          </div>
          {/* ------------------- CASTLE REGISTRATION PROCESS -------------------*/}
          <div id="registrationProcess" className="p-0">
            {renderStep()}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignupForm
