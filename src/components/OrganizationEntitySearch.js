import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CForm, CFormLabel, CFormInput, CSpinner, CAlert, CButton } from '@coreui/react'
import axios from 'axios'
import { toastNotification } from '../utils/ToastNotifications'
import { extractUserError } from '../utils/ExractErrors'
import { useAtom } from 'jotai'
import { facilityCodeAtom } from './atoms/Atoms'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import { generateJWT } from '@src/utils/JWTGenerator'

const OrganizationEntitySearch = ({ currentStep, setCurrentStep, setOTPRecord }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' })

  const [, setFacilityCode] = useAtom(facilityCodeAtom)
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  const encodedCredentials = btoa(
    `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
  )

  const onSubmit = async (data) => {
    setIsLoading(true)
    setApiError(null)
    // fetch-facility-send-otp
    // axios.defaults.withCredentials = true

    try {
      console.log('making call')
      const response = await axios.post(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/healthpro/method/healthpro.api.lib.send_otp`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/healthpro/healthpro-send-otp`,

        { facility_code: data.facilityCode },
        {
          headers: {
            // Authorization: `Basic ${encodedCredentials}`,
            Authorization: `Bearer ${await generateJWT()}`,
            // Authorization: `token ${import.meta.env.VITE_HOSTED_HEALTHPRO_ADMIN_KEY}:${import.meta.env.VITE_HOSTED_HEALTHPRO_ADMIN_SECRET}`,
          },
        },
      )
      console.log(response)
      console.log('after making call')

      if (response.data.message && response.data.message.otp_record) {
        // console.log(response)
        setOTPRecord(response.data.message.otp_record)
        setFacilityCode(data.facilityCode)
        toastNotification('OTP sent successfully', 'success')
        setCurrentStep(currentStep + 1)
      }
      if (response.data.message && response.data.message.status === 'error') {
        toastNotification(response.data.message.description, 'success')
        setApiError(response.data.message.description)
      }
    } catch (error) {
      console.log(error)
      const errorMessage = extractUserError(error)
      setApiError(errorMessage)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="py-3" aria-labelledby="facility-tab-pane">
      <CForm onSubmit={handleSubmit(onSubmit)}>
        <div className="my-2 mt-2 text-left">
          <CFormLabel className="font-bold">Facility Registration Number</CFormLabel>
          <CFormInput
            placeholder="Enter the Facility Registration Number"
            {...register('facilityCode', { required: 'Registration number is required' })}
          />
          {errors.facilityCode && (
            <p className="text-red-500 text-sm mt-1 italic">{errors.facilityCode.message}</p>
          )}

          <CAlert color="info" className="mt-4">
            <p>
              This is the unique Registration Number or Master Facility List (MFL) code for the
              facility you are onboarding. <br />
              If successful, a One Time Pin (OTP) verification message will be sent to the facility
              administrator. Kindly contact them to receive the OTP.
            </p>
          </CAlert>
        </div>
        {apiError ? (
          <div
            className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative my-1"
            role="alert"
          >
            <div className="flex items-center">
              <CIcon icon={cilWarning} className="w-5 h-5 mr-2" />
              <span className="block sm:inline">{apiError}</span>
            </div>
          </div>
        ) : null}
        {apiError === 'No organization matching facility code' ? (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Can't find the facility you're looking for?{' '}
              <a
                href="https://forms.gle/UQnxYavT2a3dWcRW7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Click here to provide details, and we'll add it for you.
              </a>
            </p>
          </div>
        ) : null}
        <div className="flex justify-end mt-4">
          <CButton
            className="w-full"
            type="submit"
            color="primary"
            disabled={!isValid || isLoading}
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            {isLoading ? (
              <>
                <CSpinner size="sm" variant="grow" style={{ width: '1.5rem', height: '1.5rem' }} />
              </>
            ) : (
              'Next'
            )}
          </CButton>
        </div>
      </CForm>
    </div>
  )
}

export default OrganizationEntitySearch
