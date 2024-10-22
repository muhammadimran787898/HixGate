import React, { useEffect, useState } from 'react'
import CIcon from '@coreui/icons-react'
import { toastNotification } from '../../../../utils/ToastNotifications'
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
import { Link } from 'react-router-dom'
import 'tailwindcss/tailwind.css'
import { cilWarning } from '@coreui/icons'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { extractUserError } from '../../../../utils/ExractErrors'
import { generateJWT } from '@src/utils/JWTGenerator'
import { fetcher } from '@src/lib/fetcher'
import { useCheckIdentity, useFetchClientData } from '@src/hooks/useVerifyIdentity'

const CR_BASE_URL = import.meta.env.VITE_CR_BASE_URL
const CLOUD_PROXY_BASE_URL = import.meta.env.UAT_PROXY_BASE_URL
const CR_USERNAME = import.meta.env.VITE_CR_USERNAME
const CR_PASSWORD = import.meta.env.VITE_CR_PASSWORD
const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const crFetchClientAuth = `Basic ${encodedCredentials}`

// const fetcher = async (url, method = 'GET', body = null) => {
//   try {
//     const isClientRegifstry = url.includes('client-registry')

//     const headers = {
//       'Content-Type': 'application/json',
//       // Authorization: isClientRegistry ? crFetchClientAuth : `Bearer ${await generateJWT()}`,
//       Authorization: `Bearer ${await generateJWT()}`,
//     }

//     const response = await axios({
//       method,
//       url,
//       headers,
//       data: body,
//     })

//     return response.data
//   } catch (error) {
//     console.error('Error fetching data:', error)
//     throw error
//   }
// }

const IdentityVerification = ({
  onNext,
  setUserDataFromCR,
  setSignupError,
  signupError,
  step,
  setStep,
}) => {
  const { register, handleSubmit, setValue } = useForm()
  const [selectedOption, setSelectedOption] = useState('National ID')
  const [idVerificationError, setIdVerificationError] = useState('')
  const [showUpdateDetailsRedirect, setShowhowUpdateDetailsRedirect] = useState(false)
  const [proceedToLogin, setProceedToLogin] = useState(false)
  // const [isLoading, setIsLoading] = useState(false)

  // const [url, setUrl] = useState(null)
  const navigate = useNavigate()

  const { trigger: triggerCheckIdentity, isMutating: isCheckingIdentity } = useCheckIdentity() // Added mutation hook for checking identity
  const { trigger: triggerFetchClientData, isMutating: isFetchingClientData } = useFetchClientData() // Added mutation hook for fetching client data

  const isLoading = isCheckingIdentity || isFetchingClientData

  const handleOptionChange = (option) => {
    setSelectedOption(option)
    setValue('identification_type', option)
  }

  const handleProceedForCitizen = async (formData) => {
    // setIsLoading(true)
    // const payloadCR = {
    //   identification_type: formData.identification_type,
    //   identification_number: formData.identification_number,
    // }
    // // const payloadNRB = {
    // //   type: formData.identification_type,
    // //   id_number: formData.identification_number,
    // // }

    // try {
    //   const url = `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-fetch-hie-developer?identification_number=${formData.identification_number}`
    //   const response = await fetcher(url, 'GET')

    //   if (response.message.status === 'success') {
    //     setSignupError('An account with this ID already exists. Please proceed to log in.')
    //     setProceedToLogin(true)
    //     setIsLoading(false)
    //   }
    //   if (response.message.status === 'error') {
    //     try {
    //       const formattedPayload = JSON.stringify(payloadCR)
    //       const url = `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/clientregistry/client-registry/fetch-client?payload=${formattedPayload}`
    //       const response = await fetcher(url, 'GET')
    //       if (response.message.total == 0) {
    //         setSignupError('Sorry, this user does not exist.')
    //         setStep(4)
    //       }
    //       const fullData = response.message.result[0]

    //       if (fullData.phone == '') {
    //         setShowhowUpdateDetailsRedirect(true)
    //         return
    //       }

    //       const retrievedData = {
    //         cr_id: fullData.id,
    //         first_name: fullData.first_name,
    //         middle_name: fullData.middle_name,
    //         last_name: fullData.last_name,
    //         gender: fullData.gender,
    //         email: fullData.email,
    //         phoneNumber: fullData.phone,
    //         citizenship: fullData.citizenship,
    //         identification_type: fullData.identification_type,
    //         identification_number: fullData.identification_number,
    //         birth_date: '1990-01-01',
    //       }
    //       setUserDataFromCR(retrievedData)
    //       // toastNotification('Successfully retrieved data', 'success')
    //       setIsLoading(false)
    //       onNext()
    //     } catch (error) {
    //       console.error('Error fetching data:', error)
    //       const errorMessage = extractUserError(error)
    //       setSignupError(errorMessage)
    //       setIsLoading(false)
    //     }
    //   }
    // } catch {
    //   console.error('Error fetching data:', error)
    //   const errorMessage = extractUserError(error)
    //   setSignupError(errorMessage)
    // } finally {
    //   setIsLoading(false)
    // }
    setSignupError('')
    setShowhowUpdateDetailsRedirect(false)

    const { identification_type, identification_number } = formData

    try {
      const verifyResponse = await triggerCheckIdentity(identification_number)

      if (verifyResponse.message.status === 'success') {
        setSignupError('An account with this ID already exists. Please proceed to log in.')
        setProceedToLogin(true)
        return
      }

      if (verifyResponse.message.status === 'error') {
        const payloadCR = {
          identification_type,
          identification_number,
        }
        const fetchResponse = await triggerFetchClientData(payloadCR)

        if (fetchResponse.message.total === 0) {
          setSignupError('Sorry, this user does not exist.')
          setStep(4)
          return
        }

        const fullData = fetchResponse.message.result[0]

        if (!fullData.phone) {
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
          birth_date: fullData.birth_date || '1990-01-01', // Use actual birth date if available
        }
        setUserDataFromCR(retrievedData)
        // toastNotification('Successfully retrieved data', 'success') // Optional: Uncomment if toast notifications are desired
        onNext()
      }
    } catch (error) {
      // Enhanced error handling
      console.error('Error during identity verification:', error)
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
    }
  }

  useEffect(() => {
    setSignupError('')
  }, [])

  const handleProceedForOrganization = (data) => {
    console.log(data)
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl border-transparent bg-gray-100 py-4" color="light">
        <CCardHeader className="text-center mb-1 border-transparent bg-gray-100">
          <h2 className="text-2xl mt-2 text-gray-600 font-bold">Create an AfyaLink account</h2>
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
                    } border-2`}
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
            {signupError && (
              <div
                className="w-full bg-orange-100 border-l-4 border-orange-500 text-orange-700 mt-3 px-4 py-3 rounded-r relative my-1"
                role="alert"
              >
                <div className="flex items-center">
                  <CIcon icon={cilWarning} className="w-5 h-5 mr-2 flex-shrink-0" />
                  <span className="block sm:inline">{signupError}</span>
                </div>
              </div>
            )}
            {!showUpdateDetailsRedirect && (
              <div>
                {proceedToLogin ? (
                  <CButton
                    type="button"
                    onClick={() => navigate('/login')}
                    color="primary"
                    className="w-full py-2 mt-4"
                  >
                    Proceed to Login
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
            Already have an account?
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

export default React.memo(IdentityVerification)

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
