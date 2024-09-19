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
import { cilCheckCircle } from '@coreui/icons'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { extractUserError } from '../utils/ExractErrors'

const CR_BASE_URL = import.meta.env.VITE_CR_BASE_URL
const CLOUD_PROXY_BASE_URL = import.meta.env.UAT_PROXY_BASE_URL
const CR_USERNAME = import.meta.env.VITE_CR_USERNAME
const CR_PASSWORD = import.meta.env.VITE_CR_PASSWORD
const encodedCredentials = btoa(`${CR_USERNAME}:${CR_PASSWORD}`)

const fetcher = async (url, method = 'GET', body = null) => {
  try {
    const response = await axios({
      method,
      url,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${encodedCredentials}`,
      },
    })
    return response.data
  } catch (error) {
    console.error('Error fetching data:', error)
    throw error
  }
}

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

  const [url, setUrl] = useState(null)
  const navigate = useNavigate()

  const handleOptionChange = (option) => {
    setSelectedOption(option)
    setValue('identification_type', option)
  }

  const handleProceedForCitizen = async (formData) => {
    setIsLoading(true)
    const payloadCR = {
      identification_type: formData.identification_type,
      identification_number: formData.identification_number,
    }
    // const payloadNRB = {
    //   type: formData.identification_type,
    //   id_number: formData.identification_number,
    // }
    const formattedPayload = JSON.stringify(payloadCR)
    const url = `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/clientregistry/client-registry/fetch-client?payload=${formattedPayload}`
    // const url = `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/nrb-ecitizen-api/nrb-ecitizen-api?id_number=${payloadNRB.id_number}&type=citizen`

    try {
      const response = await fetcher(url, 'GET')
      // console.log('Fetched data:', response)
      if (response.message.total == 0) {
        setForgotPasswordError('Sorry, this user does not exist.')
        setStep(4)
      }
      const fullData = response.message.result[0]

      if (fullData.phone == '') {
        setShowhowUpdateDetailsRedirect(true)
        return
      }

      const retrievedData = {
        cr_id: fullData.id,
        first_name: fullData.first_name,
        middle_name: fullData.middle_name,
        last_name: fullData.last_name,
        gender: fullData.gender,
        email: fullData.email,
        phoneNumber: fullData.phone,
        citizenship: fullData.citizenship,
        identification_type: fullData.identification_type,
        identification_number: fullData.identification_number,
        birth_date: fullData.birth_date,
      }
      setUserDataFromCR(retrievedData)
      // toastNotification('Successfully retrieved data', 'success')
      setIsLoading(false)
      onNext()
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      setForgotPasswordError(errorMessage)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setForgotPasswordError('')
  }, [])

  const handleProceedForOrganization = (data) => {}
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl shadow-lg rounded-lg py-4" color="light">
        <CCardHeader className="text-center mb-1">
          <h2 className="text-2xl mt-2 text-gray-600 font-bold">Reset your AfyaLink account Password</h2>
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
              <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                {forgotPasswordError}
              </CCallout>
            )}
            {!showUpdateDetailsRedirect && (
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
          </CForm>
        </CCardBody>
        <CCardFooter className="text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/login')}>
              Sign In
            </span>
          </p>
        </CCardFooter>
      </CCard>
    </div>
  )
}

export default IdentityVerificationPassword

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
