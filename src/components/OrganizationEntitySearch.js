import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { CForm, CFormLabel, CFormInput, CAlert, CButton } from '@coreui/react'
import { fetcher } from './CustomFetcher'
import { extractUserError } from './ExractErrors'
const OrganizationEntitySearch = ({ currentStep, setCurrentStep, setOTPRecord, otp_record }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' })

  const [facilityNotFound, setFacilityNotFound] = useState(false)
  const [facility, setFacility] = useState('null')
  

  const onSubmit = async (data) => {
    console.log('Form data:', data)
    const result = await handleOrganizationSearch(data)
    setFacilityNotFound(!result)
  }

  const handleOrganizationSearch = async (data) => {
    console.log('Organization Search Data:', data)
    // Call API here
    if (facility) {
      await handleSendOtp()
      setCurrentStep(currentStep + 1)
      return true
    } else {
      return false
    }
  }
  const handleSendOtp = async () => {
    const data = {
      // phone: orgDataFromHealthPro.phoneNumber,
      phone: '+254700562291',
    }

    try {
      const response = await fetcher(
        // `${import.meta.env.VITE_CR_BASE_URL}/tiberbu-send-otp`,
        'http://localhost:3001/api/tiberbu-send-otp',
        'POST',
        data,
      )
      console.log('Response:', response)
      console.log(response.message.otp_record)
      toastNotification('OTP Sent successfully', 'success')
      setOTPRecord(response.message.otp_record)
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = extractUserError(error)
    }
  }

  return (
    <div className="py-3" aria-labelledby="facility-tab-pane">
      <CForm onSubmit={handleSubmit(onSubmit)}>
        <div className="my-2 mt-2 text-left">
          <CFormLabel className="font-bold">Facility Code</CFormLabel>
          <CFormInput
            placeholder="Enter the Facility Code"
            {...register('facilityCode', { required: 'Facility Code is required' })}
          />
          {errors.facilityCode && (
            <p className="text-red-500 text-sm italic">{errors.facilityCode.message}</p>
          )}
          {facilityNotFound && (
            <CAlert color="danger" className="mt-4">
              Sorry, that facility does not exist.
            </CAlert>
          )}
          <CAlert color="info" className="mt-4">
            <p>
              Each set of production credentials will be limited to <strong>one</strong> application
              only. You can request as many credentials as needed for each application.
            </p>
          </CAlert>
        </div>
        <div className="flex justify-end mt-4">
          <CButton className="w-full" type="submit" color="primary" disabled={!isValid}>
            Next
          </CButton>
        </div>
      </CForm>
    </div>
  )
}

export default OrganizationEntitySearch
