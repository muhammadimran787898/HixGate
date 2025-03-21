import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { CButton, CFormInput, CFormLabel, CFormTextarea, CSpinner, CAlert } from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { extractResponseError } from '../utils/ExractErrors'
import { useAtom } from 'jotai'
import { useRegisterClient } from '@src/hooks/useRegisterClient'

import maskData from './DataMasking'

import { getCookie } from '@src/utils/CookieUtils'
import { facilityAtoms, dataLoadingAtoms } from '@src/state/atoms/index'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const EntityDetails = ({ currentStep, setCurrentStep }) => {
  const { facilityDataAtom } = facilityAtoms
  const { reloadOrganizationsAtom } = dataLoadingAtoms
  const [facilityDataResponse] = useAtom(facilityDataAtom)
  const facilityData = facilityDataResponse.message[0]
  const maskedFacilityData = maskData(facilityData)
  const [selectedOrganization, setSelectedOrganization] = useAtom(reloadOrganizationsAtom)

  const [newEntityError, setNewEntityError] = useState(null)
  // console.log(maskedFacilityData)

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm({
    defaultValues: {
      ...maskedFacilityData,
      industry: maskedFacilityData?.industry || '',
    },
  })
  const [selectedIndustry, setSelectedIndustry] = useState('')
  const handleIndustryChange = (e) => {
    const selectedValue = e.target.value
    setSelectedIndustry(selectedValue)
    setValue('industry', selectedValue)
  }
  const { updateEntityDetails, isLoading, error } = useRegisterClient()
  const onSubmit = async (data) => {
    // console.log('Form data:', facilityData)
    let contact_phone = data.contact_telephone
    let telephone_no = facilityData.telephone_no

    if (contact_phone.startsWith('0')) {
      contact_phone = `+254${contact_phone.slice(1)}`
    }

    if (telephone_no.startsWith('0')) {
      telephone_no = `+254${telephone_no.slice(1)}`
    }
    if (telephone_no.startsWith('254')) {
      telephone_no = `+254${telephone_no.slice(3)}`
    }

    const facility_user = getCookie('loggedInUserEmail')
    const updatedFacilityData = {
      ...facilityData,
      contact_name: data.contact_name,
      contact_id_number: data.contact_id_number,
      contact_person_email: data.contact_person_email,
      contact_telephone: contact_phone,
      telephone_no: telephone_no,
      physical_address: data.physical_address,
      county: data.county,
      sub_county: data.sub_county,
      industry: data.industry,
      user: getCookie('loggedInUserEmail'),
    }

    // console.log(updatedFacilityData)

    try {
      const response = await updateEntityDetails(updatedFacilityData)

      console.log('API Response:', response)
      if (response.message === 0) {
        setCurrentStep(currentStep + 1)
        setSelectedOrganization(true)
      }
    } catch (error) {
      console.error('Failed to submit faility details:', error)
      if (error.includes('already exists')) {
        setNewEntityError('This organization is already onboarded to a different account')
        toastNotification('This organization is already onboarded to a different account', 'error')
      } else {
        setNewEntityError(error)
        toastNotification(error, 'error')
      }
    } finally {
      // setIsLoading(false)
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
          <CFormInput type="text" id="facilityName" {...register('facility_name')} disabled />
        </div>

        <div className="mb-3">
          <CFormLabel htmlFor="industry">
            Industry <span className="text-danger">*</span>
          </CFormLabel>
          <CFormInput
            type="text"
            id="industry"
            {...register('industry', { required: 'Industry is required' })}
          />
          {errors.industry && <p className="text-danger mt-2">{errors.industry.message}</p>}
        </div>

        {/* <div className="mb-3">
          <CFormLabel htmlFor="industry">Industry</CFormLabel>
          <Controller
            name="industry"
            control={control}
            rules={{ required: 'Industry is required' }}
            render={({ field }) => (
              <>
                <CFormSelect id="industry" {...field} disabled>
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
        </div> */}
      </div>
      <div className="w-full md:w-1/2 p-2">
        <div className="mb-3">
          <CFormLabel htmlFor="facilityCode">Facility Code</CFormLabel>
          <CFormInput type="text" id="facilityCode" {...register('facility_code')} disabled />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityRegistrationNumber">Facility Registration Number</CFormLabel>
          <CFormInput
            type="text"
            id="facilityRegistrationNumber"
            {...register('facility_registration_number')}
            disabled
          />
        </div>
      </div>
      <div className="w-full p-2">
        <div className="flex flex-wrap -mx-2 mb-3">
          {/* County Field */}
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="county">
              County <span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="county"
              {...register('county', { required: 'County is required' })}
            />
            {errors.county && <p className="text-danger mt-2">{errors.county.message}</p>}
          </div>

          {/* Sub County Field */}
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="subCounty">
              Sub County <span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="subCounty"
              {...register('sub_county', { required: 'Sub County is required' })}
            />
            {errors.sub_county && <p className="text-danger mt-2">{errors.sub_county.message}</p>}
          </div>
        </div>

        <div className="mb-3">
          <CFormLabel htmlFor="physicalAddress">
            Physical Address <span className="text-danger">*</span>
          </CFormLabel>
          <CFormTextarea
            id="physicalAddress"
            {...register('physical_address', { required: 'Physical Address is required' })}
            rows={2}
          />
        </div>
      </div>
      <div className="w-full p-2">
        <h5 className="text-lg font-bold">Facility Contact Details:</h5>
        <div className="flex flex-wrap -mx-2 mb-3 mt-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            {/* Full Name Field */}
            <CFormLabel htmlFor="contact_name">
              Full Name <span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="contact_name"
              {...register('contact_name', { required: 'Full Name is required' })}
            />
            {errors.contact_name && <p className="text-danger">{errors.contact_name.message}</p>}
          </div>

          <div className="w-full md:w-1/2 px-2">
            {/* Phone Number Field */}
            <CFormLabel htmlFor="contact_telephone">
              Phone Number <span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="contact_telephone"
              placeholder="Enter 0712..."
              {...register('contact_telephone', { required: 'Phone Number is required' })}
            />
            {errors.contact_telephone && (
              <p className="text-danger" mt-2>
                {errors.contact_telephone.message}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap -mx-2 mb-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="contact_person_email">
              Email Address <span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="email"
              id="contact_person_email"
              {...register('contact_person_email', { required: 'Email Address is required' })}
            />
          </div>
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="contact_id_number">
              ID Number<span className="text-danger">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="contact_id_number"
              {...register('contact_id_number', { required: 'ID Number is required' })}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full justify-end mt-4">
        {newEntityError && <CAlert color="danger">{newEntityError}</CAlert>}
        <CButton
          className="w-full"
          type="submit"
          disabled={isLoading}
          style={{ backgroundColor: '#176BB1', border: '0px', color: 'white' }}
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
    </form>
  )
}

export default EntityDetails
