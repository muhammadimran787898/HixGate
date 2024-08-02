import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import axios from 'axios'
import {
  CButton,
  CFormInput,
  CFormLabel,
  CFormTextarea,
  CSpinner,
  CFormSelect,
  CAlert,
} from '@coreui/react'
import { industries } from '../dummyData/dummyData'
import { fetcher } from './CustomFetcher'
import { toastNotification } from './ToastNotifications'
import { extractUserError } from './ExractErrors'
import { useAtom } from 'jotai'
import { facilityDataAtom } from './atoms/Atoms'
import maskData from './DataMasking'

const EntityDetails = ({ currentStep, setCurrentStep }) => {
  const [facilityDataResponse] = useAtom(facilityDataAtom)
  const facilityData = facilityDataResponse.message[0]
  const maskedFacilityData = maskData(facilityData)
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm({
    defaultValues: {
      ...maskedFacilityData,
      industry: '',
    },
  })
  const [selectedIndustry, setSelectedIndustry] = useState('')
  const handleIndustryChange = (e) => {
    const selectedValue = e.target.value
    setSelectedIndustry(selectedValue)
    setValue('industry', selectedValue)
  }

  const onSubmit = async (data) => {
    console.log('Submitted data:', facilityData)
    const updatedFacilityData = {
      ...facilityData,
      contact_person_email: 'test@mail.com',
      contact_telephone: '+254700562291',
      industry: data.industry,
    }
    console.log(updatedFacilityData)
    setIsLoading(true)

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_FRAPPE_SERVER_BASE_URL}/api/method/hie_castle.hie_castle.api.doctype_apis.create_client`,
        updatedFacilityData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_FRAPPE_HIECASTLE_ADMIN_API_KEY}:${import.meta.env.VITE_FRAPPE_HIECASTLE_ADMIN_API_SECRET}`,
          },
        },
      )
      console.log('API Response:', response)
      toastNotification('Entity details submitted successfully', 'success')
      reset()
      setCurrentStep(currentStep + 1)
    } catch (error) {
      console.error('Failed to submit entity details:', error)
      if (error.response) {
        console.error('Error data:', error.response.data)
        console.error('Error status:', error.response.status)
        console.error('Error headers:', error.response.headers)
      } else if (error.request) {
        console.error('Error request:', error.request)
      } else {
        console.error('Error message:', error.message)
      }
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-wrap justify-between w-full m-auto"
    >
      <div className="w-full md:w-1/2 p-2">
        <div className="mb-3">
          <CFormLabel htmlFor="facilityName">Facility Name</CFormLabel>
          <CFormInput type="text" id="facilityName" {...register('facility_name')} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="industry">Industry</CFormLabel>
          <Controller
            name="industry"
            control={control}
            rules={{ required: 'Industry is required' }}
            render={({ field }) => (
              <>
                <CFormSelect id="industry" {...field}>
                  <option value="">Select Industry</option>
                  {industries.map((industry, index) => (
                    <option key={index} value={industry.name}>
                      {industry.name}
                    </option>
                  ))}
                </CFormSelect>
                {field.value && (
                  <div className="text-sm  mt-2 p-1 px-2 text-white border rounded-lg bg-info">
                    {industries.find((industry) => industry.name === field.value)?.description}
                  </div>
                )}
              </>
            )}
          />
          {errors.industry && <CAlert color="danger">{errors.industry.message}</CAlert>}
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="parentLocation">Parent Location</CFormLabel>
          <CFormInput type="text" id="parentLocation" {...register('parent_location')} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="rootParent">Root Parent</CFormLabel>
          <CFormInput type="text" id="rootParent" {...register('root_parent')} readOnly />
        </div>
      </div>
      <div className="w-full md:w-1/2 p-2">
        <div className="mb-3">
          <CFormLabel htmlFor="facilityCode">Facility Code</CFormLabel>
          <CFormInput type="text" id="facilityCode" {...register('facility_code')} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityRegistrationNumber">Facility Registration Number</CFormLabel>
          <CFormInput
            type="text"
            id="facilityRegistrationNumber"
            {...register('facility_registration_number')}
            readOnly
          />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityOwner">Facility Owner</CFormLabel>
          <CFormInput type="text" id="facilityOwner" {...register('facility_owner')} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityOwnerIdNumber">Facility Owner ID Number</CFormLabel>
          <CFormInput
            type="text"
            id="facilityOwnerIdNumber"
            {...register('facility_owner_id_number')}
            readOnly
          />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="kraPinNumber">KRA PIN Number</CFormLabel>
          <CFormInput type="text" id="kraPinNumber" {...register('kra_pin')} readOnly />
        </div>
      </div>
      <div className="w-full p-2">
        <div className="flex flex-wrap -mx-2 mb-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="county">County</CFormLabel>
            <CFormInput type="text" id="county" {...register('county')} readOnly />
          </div>
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="subCounty">Sub County</CFormLabel>
            <CFormInput type="text" id="subCounty" {...register('sub_county')} readOnly />
          </div>
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="physicalAddress">Physical Address</CFormLabel>
          <CFormTextarea id="physicalAddress" {...register('physical_address')} readOnly rows={2} />
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <CButton className="w-full" type="submit" color="primary" disabled={isLoading}>
          {isLoading ? (
            <>
              <CSpinner size="sm" variant="grow" style={{ width: '1.5rem', height: '1.5rem' }} />
              <span className="ml-2">Loading</span>
            </>
          ) : (
            'Next'
          )}
        </CButton>
      </div>
    </form>
  )
}

export default EntityDetails
