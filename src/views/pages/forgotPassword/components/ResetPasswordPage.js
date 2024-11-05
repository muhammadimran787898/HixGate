import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { toastNotification } from '../../../../utils/ToastNotifications'

import UndrawConfirmed from '../../../../assets/undraw/undraw_confirmed_re_sef7.svg'
import axios from 'axios'

import maskData from '../../../../components/DataMasking'

import { extractUserError } from '@src/utils/ExractErrors'
import { CCard, CCardBody, CCardHeader, CForm, CCardFooter, CSpinner, CButton } from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'
import { generateStrongPassword } from '@src/utils/EnforcePasswordPolicy'
import { enforcePasswordPolicy } from '@src/utils/EnforcePasswordPolicy'
import CIcon from '@coreui/icons-react'
import { cilWarning, cilShieldAlt, cilCopy, cilCheck } from '@coreui/icons'
import PasswordToggleButton from '@src/components/PasswordToggleButton'
import { generateJWT } from '@src/utils/JWTGenerator'

const fetcher = async (url, method = 'POST', body) => {
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${await generateJWT()}`,
      // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
    },
  })
  return response.data
}

const ResetPasswordPage = ({ userDataFromCR, forgotPasswordError, setForgotPasswordError }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()
  const [signupMessage, setSignupMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const { isLoading } = useFrappeAuth()
  const [buttonLoading, setButtonLoading] = useState(false)

  const maskedUserData = maskData(userDataFromCR)

  useEffect(() => {
    Object.keys(maskedUserData).forEach((key) => {
      setValue(key, maskedUserData[key])
    })
  }, [setValue, maskedUserData])

  useEffect(() => {
    const suggestedPassword = generateStrongPassword()
    setSignupMessage(suggestedPassword)
  }, [])

  const onSubmit = async (data) => {
    setButtonLoading(true)
    if (data.password !== data.confirmPassword) {
      setForgotPasswordError('Passwords do not match. Please try again.')
      setButtonLoading(false)
      return
    }

    const passwordError = enforcePasswordPolicy(data.password)
    if (passwordError) {
      const suggestedPassword = generateStrongPassword()
      setSignupMessage(suggestedPassword)
      setForgotPasswordError(passwordError)
      setButtonLoading(false)
      return
    }

    const newUserData = {
      password: data.password,
      email: userDataFromCR.email, // Use the email from userDataFromCR
    }

    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.user.reset_password`,hixgate-reset-password
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-reset-password`,
        'POST',
        newUserData,
      )
      // console.log('Success Response:', response)
      toastNotification('Password Reset Successful. Proceed to login', 'success')
      reset()
      setButtonLoading(false)
      navigate('/login')
    } catch (error) {
      const errorMessage = extractUserError(error)
      setForgotPasswordError(errorMessage)
      setButtonLoading(false)
      console.error('Error response:', error)
    } finally {
      setButtonLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(signupMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000) // Reset after 2 seconds
  }

  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  if (!signupMessage) return null

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 w-full m-0 p-3 ">
      <div className="w-full max-w-xl p-3">
        <CCardHeader className="text-center bg-gray-100 border-transparent bg-gray-100">
          <div className="mb-1">
            <img src={UndrawConfirmed} alt="Login illustration" className="w-full max-h-32" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700">Update your password</h2>
          <p className="text-gray-600 ">Kindly provide your new password</p>
        </CCardHeader>
        <CCardBody>
          <CForm
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 gap-2 mt-2 text-left"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-2">
              <div>
                <label className="block mb-2 text-md text-gray-600">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                    {...register('password', { required: true })}
                  />
                  <div className="absolute inset-y-0 right-0 mt-2">
                    <PasswordToggleButton
                      showPassword={showPassword}
                      onToggle={togglePasswordVisibility}
                    />
                  </div>
                </div>

                {errors.password && <p className="text-red-500 text-sm">Password is required</p>}
              </div>
              <div>
                <label className="block mb-2 text-md text-gray-600">Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                  {...register('confirmPassword', { required: true })}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm">Confirmation Password is required</p>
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
            {forgotPasswordError && (
              <div
                className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative my-2"
                role="alert"
              >
                <div className="flex items-center">
                  <CIcon icon={cilWarning} className="w-5 h-5 mr-2" />
                  <span className="block sm:inline text-sm">{forgotPasswordError}</span>
                </div>
              </div>
            )}
            <button
              className="flex items-center justify-center w-full px-6 py-3 mt-1 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              disabled={buttonLoading}
              type="submit"
            >
              {buttonLoading ? (
                <>
                  <CSpinner
                    size="sm"
                    variant="grow"
                    style={{ width: '1.5rem', height: '1.5rem' }}
                  />
                </>
              ) : (
                'Reset Password'
              )}
            </button>
          </CForm>
        </CCardBody>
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
      </div>
    </div>
  )
}

export default React.memo(ResetPasswordPage)
