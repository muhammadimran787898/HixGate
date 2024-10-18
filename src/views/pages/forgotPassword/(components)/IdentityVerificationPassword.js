/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react'
import CIcon from '@coreui/icons-react'
import { toastNotification } from '../utils/ToastNotifications'
import {
  CCard,
  CCardBody,
  CCallout,
  CCardHeader,
  CButton,
  CForm,
  CFormLabel,
  CFormInput,
  CRow,
  CCol,
  CAlert,
  CCardFooter,
  CFormCheck,
  CSpinner,
} from '@coreui/react'
import 'tailwindcss/tailwind.css'
import { cilCheckCircle, cilWarning } from '@coreui/icons'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { fetcher } from '@src/components/CustomFetcher'

import { useNavigate, Link } from 'react-router-dom'
import { extractUserError } from '../utils/ExractErrors'
import { generateJWT } from '@src/utils/JWTGenerator'

const CR_BASE_URL = import.meta.env.VITE_CR_BASE_URL
const CLOUD_PROXY_BASE_URL = import.meta.env.UAT_PROXY_BASE_URL
const CR_USERNAME = import.meta.env.VITE_CR_USERNAME
const CR_PASSWORD = import.meta.env.VITE_CR_PASSWORD
const encodedCredentials = btoa(`${CR_USERNAME}:${CR_PASSWORD}`)

// const fetcher = async (url, method = 'GET', body = null) => {
//   try {
//     const response = await axios({
//       method,
//       url,
//       headers: {
//         'Content-Type': 'application/json',
//         // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
//         // Authorization: `Basic ${encodedCredentials}`,
//         Authorization: `Bearer ${await generateJWT()}`,
//       },
//     })
//     return response.data
//   } catch (error) {
//     console.error('Error fetching data:', error)
//     throw error
//   }
// }

const IdentityVerificationPassword = ({
  onNext,
  setUserDataFromCR,
  setForgotPasswordError,
  forgotPasswordError,
  step,
  setStep,
}) => {
  const { register, handleSubmit, setValue } = useForm()
  const [selectedOption, setSelectedOption] = useState('National ID')
  const [isTermsChecked, setIsTermsChecked] = useState(false)
  const [idVerificationError, setIdVerificationError] = useState('')
  const [showUpdateDetailsRedirect, setShowhowUpdateDetailsRedirect] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [proceedToRegister, setProceedToRegister] = useState(false)

  const [url, setUrl] = useState(null)
  const navigate = useNavigate()

  const handleOptionChange = (option) => {
    setSelectedOption(option)
    setValue('identification_type', option)
  }

  const handleProceedForCitizen = async (formData) => {
    const url = `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?identification_number=${formData.identification_number}`

    try {
      setIsLoading(true)
      const response = await fetcher(url, 'GET')
      // console.log('Fetched data:', response)
      if (response.message.status == 'error') {
        setForgotPasswordError('Sorry, this user does not exist. Please proceed to register.')
        setProceedToRegister(true)
      }
      if (response.message.status === 'success') {
        setUserDataFromCR(response.message.data)
        onNext()
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      setForgotPasswordError(errorMessage)
      setIsLoading(false)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setForgotPasswordError('')
  }, [])

  const handleProceedForOrganization = (data) => {}
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl py-4 border-transparent" color="light">
        <CCardHeader className="text-center mb-1 bg-gray-100 border-transparent">
          <h2 className="text-2xl mt-2 text-gray-600 font-bold">
            Reset your AfyaLink account Password
          </h2>
          <p className="text-gray-600">Enter your identification details below to be verified</p>
        </CCardHeader>
        <CCardBody>
          <CForm
            onSubmit={handleSubmit(
              selectedOption === 'National ID'
                ? handleProceedForCitizen
                : handleProceedForOrganization,
            )}
          >
            <div className="my-2 text-left">
              <CFormLabel className="block text-gray-700 mb-2 text-left">Select ID Type</CFormLabel>
              <CRow>
                <CCol>
                  <div
                    className={`p-2 text-gray-700 rounded-md ${
                      selectedOption === 'National ID'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-1`}
                  >
                    <CFormCheck
                      type="radio"
                      id="kenyanCitizen"
                      name="identification_type"
                      value="National ID"
                      label="Kenyan Citizen"
                      checked={selectedOption === 'National ID'}
                      onClick={() => handleOptionChange('National ID')}
                      {...register('identification_type', { required: true })}
                    />
                  </div>
                </CCol>
                {/* <CCol>
                  <div
                    className={`p-2 text-gray-700 rounded-md m-auto ${
                      selectedOption === 'Organization'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-2`}
                  >
                    <CFormCheck
                      type="radio"
                      id="organization"
                      name="identification_type"
                      value="Organization"
                      label="Organization"
                      checked={selectedOption === 'Organization'}
                      onClick={() => handleOptionChange('Organization')}
                      {...register('identification_type')}
                    />
                  </div>
                </CCol> */}
              </CRow>
            </div>
            <div className="my-2 text-left text-gray-700">
              <CFormLabel>
                {selectedOption === 'National ID' ? 'ID Number' : 'Organization ID'}
              </CFormLabel>

              <CFormInput
                type="text"
                {...register('identification_number', { required: true })}
                placeholder={`Enter your ${selectedOption === 'National ID' ? 'ID number' : 'Organization ID'}`}
                className="w-full p-2  !bg-white dark:!bg-white !text-gray-800 dark:!text-gray-800 border-1 border-blue-500 rounded-md !placeholder-gray-400 dark:!placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                style={{
                  backgroundColor: 'white',
                  color: '#1f2937',
                  borderColor: '#3b82f6',
                }}
              />
              {idVerificationError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {idVerificationError.message}
                </CCallout>
              )}
            </div>
            {showUpdateDetailsRedirect && (
              <>
                <CAlert color="info" className="mt-4">
                  <h3>Account Details Incomplete</h3>
                  <br />
                  Please proceed to the Afyangu portal to update your <strong>
                    phone number
                  </strong>{' '}
                  details. You can update this information online at{' '}
                  <a href="https://afyayangu.go.ke" target="_blank" rel="noopener noreferrer">
                    https://afyayangu.go.ke
                  </a>{' '}
                  or through our USSD service by dialing <strong>*147#</strong>.
                </CAlert>
              </>
            )}
            {forgotPasswordError && (
              <div
                className="w-full bg-red-100 border-l-4 border-red-500 text-red-700 mt-3 px-4 py-3 rounded-r relative my-1"
                role="alert"
              >
                <div className="flex items-center">
                  <CIcon icon={cilWarning} className="w-5 h-5 mr-2 flex-shrink-0" />
                  <span className="block sm:inline">{forgotPasswordError}</span>
                </div>
              </div>
            )}
            {!showUpdateDetailsRedirect && (
              <div>
                {proceedToRegister ? (
                  <CButton
                    type="button"
                    onClick={() => navigate('/register')}
                    color="primary"
                    className="w-full py-2 mt-4"
                  >
                    Proceed to Register
                  </CButton>
                ) : (
                  <CButton type="submit" color="primary" className="w-full py-2 mt-4">
                    {isLoading ? (
                      <>
                        <CSpinner
                          size="sm"
                          variant="grow"
                          style={{ width: '1.5rem', height: '1.5rem' }}
                        />
                      </>
                    ) : (
                      'Proceed'
                    )}
                  </CButton>
                )}
              </div>
            )}
          </CForm>
        </CCardBody>
        <CCardFooter className="text-center border-transparent bg-gray-100">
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

export default React.memo(IdentityVerificationPassword)

// PHONE NUMBER INPUT
{
  /* <div className="my-2 text-left">
<CFormLabel>Phone Number</CFormLabel>
<div className="flex items-center">
  <span className="inline-flex items-center px-3 py-2 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
    <CIcon icon={cifKe} alt="KE" className="mr-2" height={20} />
    +254
  </span>
  <CFormInput
    type="text"
    className="rounded-l-none rounded-r-md border border-gray-300"
    placeholder="712345678"
    {...register('phoneNumber', { required: true })}
  />
</div>
<CFormText className="mt-2">
  A verification code will be sent to the provided phone number for authentication
</CFormText>
</div> */
}
