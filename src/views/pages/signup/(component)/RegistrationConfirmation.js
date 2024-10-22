import '../../../..'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { toastNotification } from '../../../../utils/ToastNotifications'
import UndrawConfirmed from '../../../../assets/undraw/undraw_confirmed_re_sef7.svg'
import axios from 'axios'
import maskData from '../../../../components/DataMasking'
import { extractUserError } from '../../../../utils/ExractErrors'

import { CCard, CCardBody, CCardHeader, CForm, CCardFooter, CSpinner, CButton } from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'
import { enforcePasswordPolicy, generateStrongPassword } from '@src/utils/EnforcePasswordPolicy'
import CIcon from '@coreui/icons-react'
import { cilWarning, cilCopy, cilShieldAlt, cilCheck } from '@coreui/icons'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const fetcher = async (url, method = 'POST', body) => {
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      // Authorization: `token ${import.meta.env.VITE_LOCAL_HIECASTLE_KEY}:${import.meta.env.VITE_LOCAL_HIECASTLE_SECRET}`,
      // Authorization: `Basic ${encodedCredentials}`,
      Authorization: `Bearer ${await generateJWT()}`,
    },
  })
  return response.data
}

const RegistrationConfirmation = ({ userDataFromCR, signupError, setSignupError }) => {
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()
  const [signupMessage, setSignupMessage] = useState('')

  // ------------------------- USING FRAPPE AUTH -------------------------

  const maskedUserData = maskData(userDataFromCR)

  useEffect(() => {
    const suggestedPassword = generateStrongPassword()
    setSignupMessage(suggestedPassword)
  }, [])

  useEffect(() => {
    Object.keys(maskedUserData).forEach((key) => {
      setValue(key, maskedUserData[key])
    })
  }, [setValue])

  const signupHandler = async (data) => {
    // console.log('Signup Data: ', data)

    if (data.password !== data.confirmPassword) {
      setSignupError('Passwords do not match. Please try again.')
      return
    }

    const passwordError = enforcePasswordPolicy(data.password)
    // console.log(passwordError)
    if (passwordError) {
      // const suggestedPassword = generateStrongPassword()
      // setSignupMessage(suggestedPassword)
      setSignupError(passwordError)
      return
    }

    const newUserData = {
      ...userDataFromCR,
      password: data.password,
      email: data.email,
      phone: data.phoneNumber,
      cr_number: userDataFromCR.cr_id,
      organization: data.organization,
      systems: data.systems,
    }

    // console.log(newUserData)
    try {
      // console.log('trying')
      setIsLoading(true)
      const response = await fetcher(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.user.register_user`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-user-registration`,
        'POST',
        newUserData,
      )
      // console.log('Success Response:', response)
      toastNotification('Registration Successful. Proceed to login', 'success')
      reset()
      navigate('/login')
      // console.log('end of trying')
    } catch (error) {
      const duplicateError = extractUserError(error)
      console.log(duplicateError)
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
      console.error('Error response:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(signupMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000) // Reset after 2 seconds
  }

  if (!signupMessage) return null
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 w-full m-0 p-3">
      <div className="w-full max-w-4xl mt-2 mx-auto p-3 border-transparent bg-gray-100">
        <CCardHeader className="text-center border-transparent bg-gray-100">
          <div className="mb-1">
            <img
              src={UndrawConfirmed}
              alt="Login illustration"
              className="w-full max-h-20 object-contain"
            />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-600">
            Verify Your Details and Create Your Account
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Confirm that the information below is correct and submit to sign up.
          </p>
        </CCardHeader>
        <CCardBody className="text-center bg-gray-100">
          <div className="mb-4">
            <p className="text-left bg-gray-400 p-2 rounded-lg font-bold text-sm sm:text-base">
              CLIENT REGISTRY ID: {userDataFromCR.cr_id}
            </p>
          </div>
          <CForm
            onSubmit={handleSubmit(signupHandler)}
            className="grid grid-cols-1 gap-4 mt-2 text-left"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">First Name</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('first_name', { required: true })}
                  readOnly
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">First Name is required</p>
                )}
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">Middle Name</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('middle_name', { required: false })}
                  readOnly
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">Last Name</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('last_name', { required: true })}
                  readOnly
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">Last Name is required</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">
                  Email Address
                </label>
                <input
                  type="email"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('email', { required: true })}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">Email Address is required</p>
                )}
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">Phone Number</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('phoneNumber', { required: true })}
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-xs mt-1">Phone Number is required</p>
                )}
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">Gender</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('gender', { required: true })}
                  readOnly
                />
                {errors.gender && <p className="text-red-500 text-xs mt-1">Gender is required</p>}
              </div>
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-600">
                Organization Name
              </label>
              <input
                type="text"
                placeholder="Organization that you represent"
                className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                {...register('organization', { required: true })}
              />
              {errors.organization && (
                <p className="text-red-500 text-xs mt-1">Organization is required</p>
              )}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-600">System Name</label>
              <input
                type="text"
                placeholder="System(s) to integrate"
                className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                {...register('systems', { required: true })}
              />
              {errors.systems && (
                <p className="text-red-500 text-xs mt-1">System name is required</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('password', { required: true })}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">Password is required</p>
                )}
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="block w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-400 focus:ring-opacity-40"
                  {...register('confirmPassword', { required: true })}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">Confirmation Password is required</p>
                )}
              </div>
            </div>

            {signupMessage && (
              <CCallout color="info" className="mt-1 mb-1">
                <div className="flex items-center mb-2">
                  <CIcon icon={cilShieldAlt} size="xl" className="text-primary mr-2" />
                  <h6 className="mb-0 text-sm font-medium">Suggested Strong Password</h6>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center">
                  <code className="bg-light p-2 rounded text-sm mb-2 sm:mb-0">{signupMessage}</code>
                  <CButton
                    color={copied ? 'success' : 'primary'}
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    className="mt-2 sm:mt-0 sm:ml-3 w-full sm:w-auto"
                  >
                    <CIcon icon={copied ? cilCheck : cilCopy} size="sm" className="mr-1" />
                    {copied ? 'Copied' : 'Copy'}
                  </CButton>
                </div>
              </CCallout>
            )}

            {signupError && (
              <div
                className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative my-1"
                role="alert"
              >
                <div className="flex items-center">
                  <CIcon icon={cilWarning} className="w-5 h-5 mr-2" />
                  <span className="block sm:inline text-sm">{signupError}</span>
                </div>
              </div>
            )}

            <CCallout className="bg-blue-300 w-full p-2 py-2 text-center text-sm border-0">
              Please confirm your email address and mobile number. Your account validation will be
              done through your submitted email.
            </CCallout>

            <button className="flex items-center justify-center w-full px-6 py-3 text-sm sm:text-base font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50">
              {isLoading ? (
                <CSpinner
                  size="sm"
                  variant="grow"
                  style={{ width: '1.5rem', height: '1.5rem', margin: 'auto' }}
                />
              ) : (
                <>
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
                </>
              )}
            </button>
          </CForm>
        </CCardBody>
        <CCardFooter className="text-center pt-4 border-transparent bg-gray-100">
          <p className="text-gray-600">
            Already have an account?{' '}
            <span className="text-blue-600 cursor-pointer">
              <Link to="/login" className="mx-2 text-base">
                Sign In
              </Link>
            </span>
          </p>
        </CCardFooter>
      </div>
    </div>
  )
}

export default RegistrationConfirmation
