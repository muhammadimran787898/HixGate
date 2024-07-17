import '../../../Customcss.css'

import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { CCard, CCardBody, CCardHeader, CButton } from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'

import IdentityVerification from '../../../components/IdentityVerification'
import RegistrationInfo from '../../../components/RegistrationInfo'
import OTPVerification from '../../../components/OTPVerification'
// import RegistrationConfirmation from '../../../components/RegistrationConfirmation'

const SignupForm = () => {
  const [signupError, setSignupError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [customError, setCustomError] = useState('')
  const navigate = useNavigate()

  // ------------------------- USING FRAPPE AUTH -------------------------
  const { isLoading } = useFrappeAuth()

  const signupHandler = () => {
    console.log('Signup Data: ', data)
    if (data.password !== data.confirmPassword) {
      setCustomError('Passwords do not match. Please try again!')
      return
    } else {
      // setCustomError("Passwords do not match. Please try again!");
    }
    setIsLogin(true)
    navigate('/login')

    reset()
  }

  const [step, setStep] = useState(0)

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

      default:
        return null
    }
  }

  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center dark:bg-gray-100 p-4 rounded-lg shadow-lg xl:w-full w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex bg-black flex-wrap rounded-xl  h-full w-2/3 text-center text-white"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.95,
            }}
          >
            <div className="m-auto w-2/3">
              <p className="text-6xl my-4 mx-4 uppercase font-bold">
                CASTLE <span className="text-blue-700">Developer</span> Portal
              </p>
              <p className="text-lg m-4">
                Empowering Healthcare Innovation! <br /> We are committed to fostering the future of
                healthcare technology by providing seamless access to national health registries.
              </p>
            </div>
          </div>
          {/* ------------------- CASTLE REGISTRATION PROCESS -------------------*/}
          <div id="registrationProcess">{renderStep()}</div>
        </div>
      </div>
    </section>
  )
}

export default SignupForm

//  <div className="lg:w-1/3 w-full lg:py-8 lg:px-8 py-4 px-2 m-4 text-gray-800">
//             <h1 className="text-3xl tracking-wider text-gray-600 uppercase ">
//               VERIFY YOUR DETAILS
//             </h1>
//             <form
//               onSubmit={handleSubmit(signupHandler)}
//               className="grid grid-cols-1 gap-2 mt-8 text-left"
//             >
//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                 <div>
//                   <label className="block mb-2 text-md text-gray-900 ">First Name</label>
//                   <input
//                     type="text"
//                     placeholder="John"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('firstName', { required: true })}
//                   />
//                   {errors.firstName && (
//                     <p className="text-red-500 text-sm">First Name is required</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block mb-2 text-md text-gray-600 ">Last Name</label>
//                   <input
//                     type="text"
//                     placeholder="Snow"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('lastName', { required: true })}
//                   />
//                   {errors.lastName && <p className="text-red-500 text-sm">Last Name is required</p>}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-8">
//                 <div>
//                   <label className="block mb-2 text-md text-gray-600 ">Email Address</label>
//                   <input
//                     type="email"
//                     placeholder="johnsnow@example.com"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('email', { required: true })}
//                   />
//                   {errors.email && (
//                     <p className="text-red-500 text-sm">Email Address is required</p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block mb-2 text-md text-gray-600 ">Phone Number</label>
//                   <input
//                     type="text"
//                     placeholder="XXX-XXXX-XXX"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('phoneNumber', { required: true })}
//                   />
//                   {errors.phoneNumber && (
//                     <p className="text-red-500 text-sm">Phone Number is required</p>
//                   )}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-8">
//                 <div>
//                   <label className="block mb-2 text-md text-gray-600 ">Password</label>
//                   <input
//                     type="password"
//                     placeholder="Enter your password"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('password', { required: true })}
//                   />
//                   {errors.password && <p className="text-red-500 text-sm">Password is required</p>}
//                 </div>
//                 <div>
//                   <label className="block mb-2 text-md text-gray-600 ">Confirm Password</label>
//                   <input
//                     type="password"
//                     placeholder="Confirm your password"
//                     className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
//                     {...register('confirmPassword', { required: true })}
//                   />
//                   {errors.confirmPassword && (
//                     <p className="text-red-500 text-sm">Confirmation Password is required</p>
//                   )}
//                 </div>
//               </div>
//               {customError && <p className="text-red-500 text-sm w-full">{customError}</p>}
//               {signupError && (
//                 <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
//                   {signupError.message}
//                 </CCallout>
//               )}
//               <button
//                 className="flex items-center justify-between w-full px-6 py-3 mt-4 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
//                 disabled={isLoading}
//                 // onClick={signupHandler}
//               >
//                 <span>Sign Up</span>
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="w-5 h-5 rtl:-scale-x-100"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </button>
//             </form>
//             <p className="mt-4 text-gray-500 dark:text-gray-400">
//               Already have an account?
//               <span className="text-blue-500 cursor-pointer" onClick={() => navigate('/login')}>
//                 Login
//               </span>
//             </p>
//           </div>
