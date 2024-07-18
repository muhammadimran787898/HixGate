import '../'
import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CForm,
  CCardFooter,
  CFormCheck,
} from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'

const RegistrationConfirmation = () => {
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

  return (
    <CCard className=" w-5/6 m-auto bg-white px-4 py-4 max-w-2xl p-6 shadow-lg rounded-lg">
      <CCardHeader className="text-center mb-1 bg-gray-100">
        <h2 className="text-2xl font-bold">Verify Your Details</h2>
        <p className="text-gray-600 ">
          Confirm that the information below is correct and submit to sign up.
        </p>
      </CCardHeader>
      <CCardBody>
        <CForm
          onSubmit={handleSubmit(signupHandler)}
          className="grid grid-cols-1 gap-2 mt-2 text-left"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label className="block mb-2 text-md text-gray-900 ">First Name</label>
              <input
                type="text"
                placeholder="first"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('firstName', { required: true })}
              />
              {errors.firstName && <p className="text-red-500 text-sm">First Name is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-900 ">Middle Name</label>
              <input
                type="text"
                placeholder="middle"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('middle_name', { required: true })}
              />
              {errors.firstName && <p className="text-red-500 text-sm">Middle Name is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Last Name</label>
              <input
                type="text"
                placeholder="last"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('lastName', { required: true })}
              />
              {errors.lastName && <p className="text-red-500 text-sm">Last Name is required</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-2">
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Email Address</label>
              <input
                type="email"
                placeholder="username@example.com"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('email', { required: true })}
              />
              {errors.email && <p className="text-red-500 text-sm">Email Address is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Phone Number</label>
              <input
                type="text"
                placeholder="XXX-XXXX-XXX"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('phoneNumber', { required: true })}
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm">Phone Number is required</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-2">
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('password', { required: true })}
              />
              {errors.password && <p className="text-red-500 text-sm">Password is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('confirmPassword', { required: true })}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">Confirmation Password is required</p>
              )}
            </div>
          </div>
          {customError && <p className="text-red-500 text-sm w-full">{customError}</p>}
          {signupError && (
            <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
              {signupError.message}
            </CCallout>
          )}
          <div className="flex flex-row align-top bg-blue-50 p-4 rounded-lg mt-2">
            <div className="flex justify-center mt-2 mr-2">
              <CFormCheck
                id="agreeToTerms"
                name="agreeToTerms"
                // label="I agree"
                {...register('agreeToTerms', { required: true })}
              />
            </div>
            <p className="text-center text-sm text-gray-700">
              By proceeding, you agree to our{' '}
              <a href="#" className="text-blue-600">
                Terms and Conditions
              </a>{' '}
              and{' '}
              <a href="#" className="text-blue-600">
                Privacy Policy
              </a>
              , consenting to the collection, use, and sharing of your information as described
              therein.
            </p>
          </div>

          <button
            className="flex items-center justify-between w-full px-6 py-3 mt-1 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
            disabled={isLoading}
            // onClick={signupHandler}
          >
            <span>Sign Up</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 rtl:-scale-x-100"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </CForm>
      </CCardBody>
      <CCardFooter className="text-center mt-4">
        <p className="text-gray-600">
          Already have an account?{' '}
          <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/login')}>
            Sign In
          </span>
        </p>
      </CCardFooter>
    </CCard>
  )
}

export default RegistrationConfirmation
