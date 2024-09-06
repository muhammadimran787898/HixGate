import '../'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toastNotification } from '../utils/ToastNotifications'
import UndrawConfirmed from '../assets/undraw/undraw_confirmed_re_sef7.svg'
import axios from 'axios'
import maskData from './DataMasking'
import { extractUserError } from '../utils/ExractErrors'
import { CCard, CCardBody, CCardHeader, CForm, CCardFooter } from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'
import { enforcePasswordPolicy, generateStrongPassword } from '@src/utils/EnforcePasswordPolicy'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'

const fetcher = async (url, method = 'POST', body) => {
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
      // Authorization: `token ${import.meta.env.VITE_FRAPPE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_ADMIN_API_SECRET}`,
    },
  })
  return response.data
}

const RegistrationConfirmation = ({ userDataFromCR, signupError, setSignupError }) => {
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
  const { isLoading } = useFrappeAuth()

  const maskedUserData = maskData(userDataFromCR)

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
      const suggestedPassword = generateStrongPassword()
      setSignupMessage(suggestedPassword)
      setSignupError(passwordError)
      return
    }

    const newUserData = {
      ...userDataFromCR,
      password: data.password,
      email: data.email,
      phone: data.phoneNumber,
      cr_number: userDataFromCR.cr_id,
      // 36855548
    }

    // console.log(newUserData)
    try {
      const response = await fetcher(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/api/method/hie_castle.hie_castle.api.user.register_user`,
        'POST',
        newUserData,
      )
      console.log('Success Response:', response)
      toastNotification('Registration Successful. Proceed to login', 'success')
      reset()
      navigate('/login')
    } catch (error) {
      const errorMessage = extractUserError(error)
      setSignupError(errorMessage)
      console.error('Error response:', error)
    } finally {
    }
  }

  return (
    <CCard className=" w-full m-auto bg-white px-1 py-1 max-w-2xl p-1 shadow-lg rounded-lg h-screen">
      <CCardHeader className="text-center bg-gray-100">
        {/* SVG */}
        <div className="mb-1 ">
          <img src={UndrawConfirmed} alt="Login illustration" className="w-full max-h-32" />
        </div>
        <h2 className="text-2xl font-bold">Verify Your Details and Create Your Account</h2>
        <p className="text-gray-600 ">
          Confirm that the information below is correct and submit to sign up.
        </p>
      </CCardHeader>
      <CCardBody>
        <div className="">
          <p className="text-left dark:bg-gray-400  p-2 rounded-lg font-bold">
            CLIENT REGISTRY ID: {userDataFromCR.cr_id}
          </p>
        </div>
        <CForm
          onSubmit={handleSubmit(signupHandler)}
          className="grid grid-cols-1 gap-2 mt-2 text-left"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label className="block mb-2 text-md text-gray-600 ">First Name</label>
              <input
                type="text"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('first_name', { required: true })}
                readOnly
              />
              {errors.firstName && <p className="text-red-500 text-sm">First Name is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Middle Name</label>
              <input
                type="text"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('middle_name', { required: false })}
                readOnly
              />
              {errors.firstName && <p className="text-red-500 text-sm">Middle Name is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Last Name</label>
              <input
                type="text"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('last_name', { required: true })}
                readOnly
              />
              {errors.lastName && <p className="text-red-500 text-sm">Last Name is required</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mt-3">
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Email Address</label>
              <input
                type="email"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('email', { required: true })}
              />
              {errors.email && <p className="text-red-500 text-sm">Email Address is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Phone Number</label>
              <input
                type="text"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('phoneNumber', { required: true })}
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm">Phone Number is required</p>
              )}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 ">Gender</label>
              <input
                type="text"
                placeholder=""
                className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('gender', { required: true })}
                readOnly
              />
              {errors.lastName && <p className="text-red-500 text-sm">Gender is required</p>}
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
          {signupMessage && (
            <CCallout className="bg-green-100 border-0  text-green-700 p-1 text-sm px-3">
              Suggested strong password: {''}
              <strong>{signupMessage}</strong>
            </CCallout>
          )}
          {signupError && (
            <div
              className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative my-2"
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

          <button
            className="flex items-center justify-between w-full px-6 py-3 mt-1 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
            disabled={isLoading}
            type="submit"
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

// {
//   "cr_id": "CR1715346951912-1",
//   "first_name": "MICHELLE",
//   "middle_name": "MWANGI",
//   "last_name": "MUTHONI",
//   "gender": "Female",
//   "email": "gathagefelix@gmail.com",
//   "phoneNumber": "+254700*****1",
//   "citizenship": "KENYAN",
//   "password": "%^*ml3IbB1IP",
//   "cr_number": "CR1715346951912-1"
// }

// {
//   "resourceType": "Patient",
//   "id": "CR1715346951912-1",
//   "meta": {
//       "versionId": "1",
//       "creationTime": "2024-07-17 19:48:28.585221",
//       "lastUpdated": "2024-08-03 22:36:18.021449",
//       "source": "http://cr.paperless.co.ke"
//   },
//   "originSystem": {
//       "system": "TIBERBU-CLIENT-PORTAL",
//       "record_id": ""
//   },
//   "title": "",
//   "first_name": "MICHELLE",
//   "middle_name": "",
//   "last_name": "MUTHONI",
//   "gender": "Female",
//   "date_of_birth": "1995-02-05",
//   "place_of_birth": "NAIROBI",
//   "person_with_disability": 0,
//   "citizenship": "KENYAN",
//   "kra_pin": "",
//   "preferred_primary_care_network": "",
//   "employment_type": "",
//   "civil_status": "",
//   "identification_type": "National ID",
//   "identification_number": "31709830",
//   "other_identifications": [],
//   "dependants": [],
//   "is_alive": 1,
//   "deceased_datetime": "",
//   "phone": "+254700562291",
//   "biometrics_verified": 0,
//   "biometrics_score": 0,
//   "email": "michellemwangim@gmail.com",
//   "country": "",
//   "county": "",
//   "sub_county": "",
//   "ward": "",
//   "village_estate": "",
//   "building_house_no": "",
//   "latitude": "",
//   "longitude": "",
//   "province_state_country": "",
//   "zip_code": "",
//   "identification_residence": "",
//   "employer_name": "",
//   "employer_pin": "",
//   "disability_category": "",
//   "disability_subcategory": "",
//   "disability_cause": "",
//   "in_lawful_custody": "",
//   "admission_remand_number": "",
//   "document_uploads": [],
//   "photo": "",
//   "alternative_contacts": [],
//   "gross_income": 0,
//   "gross_income_currency": "",
//   "uploaded_photo": "",
//   "postal_address": "",
//   "estimated_contribution": 0,
//   "city": "",
//   "id_serial": "",
//   "is_agent": 0,
//   "agent_id": ""
// }
