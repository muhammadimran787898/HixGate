import React, { useState } from 'react'
import CIcon from '@coreui/icons-react'
import { toastNotification } from './ToastNotifications'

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
} from '@coreui/react'
import 'tailwindcss/tailwind.css'
import { cilCheckCircle } from '@coreui/icons'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { extractUserError } from './ExractErrors'

const CR_BASE_URL = import.meta.env.VITE_CR_BASE_URL
const LOCAL_PROXY_BASE_URL = import.meta.env.VITE_LOCAL_EXPRESS_PROXY_SERVER_BASE_URL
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

const IdentityVerification = ({ onNext, setUserDataFromCR, setSignupError, signupError }) => {
  const { register, handleSubmit, setValue } = useForm()
  const [selectedOption, setSelectedOption] = useState('National ID')
  const [isTermsChecked, setIsTermsChecked] = useState(false)
  const [idVerificationError, setIdVerificationError] = useState('')

  const [url, setUrl] = useState(null)
  const navigate = useNavigate()

  const handleOptionChange = (option) => {
    setSelectedOption(option)
    setValue('identification_type', option)
  }

  const handleCheckboxChange = (e) => {
    setIsTermsChecked(e.target.checked)
  }

  const handleProceed = async (formData) => {
    // Create payload object
    const payload = {
      identification_type: formData.identification_type,
      identification_number: formData.identification_number,
    }
    const formattedPayload = JSON.stringify(payload)
    const url = `${LOCAL_PROXY_BASE_URL}/client-registry/fetch-client?payload=${formattedPayload}`

    try {
      const response = await fetcher(url, 'GET')
      console.log('Fetched data:', response)
      if (response.message.total == 0) {
        setSignupError('Sorry, this user does not exist.')
      }
      const fullData = response.message.result[0]
      const retrievedData = {
        cr_id: fullData.id,
        first_name: fullData.first_name,
        middle_name: fullData.middle_name,
        last_name: fullData.last_name,
        gender: fullData.gender,
        email: fullData.email,
        phoneNumber: fullData.phone,
        citizenship: fullData.citizenship,
      }
      setUserDataFromCR(retrievedData)
      toastNotification('Successfully retrieved data', 'success')
      onNext()
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl shadow-lg rounded-lg">
        <CCardHeader className="text-center mb-4">
          <h2 className="text-2xl font-bold">Register to create an account with Castle</h2>
          <p className="text-gray-600">Enter your identification details below to be verified</p>
        </CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit(handleProceed)}>
            <div className="my-2 text-left">
              <CFormLabel className="block text-gray-700 mb-2 text-left">Select ID Type</CFormLabel>
              <CRow>
                <CCol>
                  <div
                    className={`p-2 rounded-md ${
                      selectedOption === 'National ID'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-2`}
                  >
                    <CFormCheck
                      type="radio"
                      id="kenyanCitizen"
                      name="identification_type"
                      value="National ID"
                      label="Kenyan Citizen"
                      checked={selectedOption === 'National ID'}
                      onChange={() => handleOptionChange('National ID')}
                      {...register('identification_type', { required: true })}
                    />
                  </div>
                </CCol>
                <CCol>
                  <div
                    className={`p-2 rounded-md m-auto ${
                      selectedOption === 'foreign'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-2`}
                  >
                    <CFormCheck
                      type="radio"
                      id="foreignResident"
                      name="identification_type"
                      value="foreign"
                      label="Foreign Resident"
                      checked={selectedOption === 'foreign'}
                      onChange={() => handleOptionChange('foreign')}
                      disabled
                      {...register('identification_type')}
                    />
                  </div>
                </CCol>
              </CRow>
            </div>
            <div className="my-2 text-left">
              <CFormLabel>ID Number</CFormLabel>
              <CFormInput
                placeholder="Enter your ID number"
                {...register('identification_number', { required: true })}
              />
              {idVerificationError && (
                <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                  {idVerificationError.message}
                </CCallout>
              )}
            </div>
            {signupError && (
              <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                {signupError}
              </CCallout>
            )}
            <CAlert color="success" className="d-flex align-items-center">
              <CIcon icon={cilCheckCircle} className="flex-shrink-0 me-2" width={24} height={24} />
              <div>An example success alert with an icon</div>
            </CAlert>
            {/* --- Privacy policy --- */}
            <div className="flex flex-row align-top bg-blue-50 p-4 rounded-lg mt-6">
              <div className="flex justify-center mt-2 mr-2">
                <CFormCheck
                  id="agreeToTerms"
                  name="agreeToTerms"
                  onClick={handleCheckboxChange}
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
            <CButton
              type="submit"
              color="primary"
              className="w-full py-2 mt-4"
              disabled={!isTermsChecked}
            >
              Proceed
            </CButton>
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

export default IdentityVerification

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
