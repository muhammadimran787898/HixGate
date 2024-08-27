import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CForm, CFormLabel, CFormInput, CSpinner, CAlert, CButton } from '@coreui/react'
import axios from 'axios'
import { toastNotification } from '../utils/ToastNotifications'
import { extractUserError } from '../utils/ExractErrors'
import { useAtom } from 'jotai'
import { facilityCodeAtom } from './atoms/Atoms'

const OrganizationEntitySearch = ({ currentStep, setCurrentStep, setOTPRecord }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' })

  const [, setFacilityCode] = useAtom(facilityCodeAtom)
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  const CR_USERNAME = import.meta.env.VITE_CR_USERNAME
  const CR_PASSWORD = import.meta.env.VITE_CR_PASSWORD
  const encodedCredentials = btoa(`${CR_USERNAME}:${CR_PASSWORD}`)

  const onSubmit = async (data) => {
    setIsLoading(true)
    setApiError(null)
    // fetch-facility-send-otp
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/healthpro/api/method/healthpro.api.lib.send_otp`,
        // `${import.meta.env.VITE_UAT_PROXY_BASE_URL}/healthpro/fetch-facility-send-otp`,

        { facility_code: data.facilityCode },
        {
          headers: {
            // Authorization: `Basic ${encodedCredentials}`,
            Authorization: `token ${import.meta.env.VITE_HOSTED_HEALTHPRO_ADMIN_KEY}:${import.meta.env.VITE_HOSTED_HEALTHPRO_ADMIN_SECRET}`,
          },
        },
      )

      if (response.data.message && response.data.message.otp_record) {
        console.log(response)
        setOTPRecord(response.data.message.otp_record)
        setFacilityCode(data.facilityCode)
        toastNotification('OTP sent successfully', 'success')
        setCurrentStep(currentStep + 1)
      } else {
        throw new Error('Unexpected response from server')
      }
    } catch (error) {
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
            <p className="text-red-500 text-sm italic">{errors.facilityCode.message}</p>
          )}
          {apiError && (
            <CAlert color="danger" className="mt-4">
              {apiError}
            </CAlert>
          )}
          <CAlert color="info" className="mt-4">
            <p>
              If successful, a One Time Pin (OTP) verification message will be sent to the facility
              admin. Kindly contact them to receive the OTP.
            </p>
          </CAlert>
        </div>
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
                {/* <span className="ml-2">Loading</span> */}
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
