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
      facility_fid: data.facility_fid,
      user: getCookie('loggedInUserEmail'),
    }

    console.log(updatedFacilityData)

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
      className="max-w-full mx-auto bg-white rounded-lg p-3"
    >
      {/* Form Header */}
      <div className="mb-6 border-l-4 border-blue-600 bg-blue-50 p-4 rounded-md">
        <h2 className="text-2xl font-semibold text-gray-800">Facility Registration</h2>
        <p className="text-md text-gray-600">
          Please review and confirm the facility information below. All fields marked with an
          asterisk (*) are required to complete onboarding.
        </p>
      </div>

      {/* Facility Information Section */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-700 mb-4 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          Facility Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="facilityName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Facility Name
              </label>
              <input
                type="text"
                id="facilityName"
                {...register('facility_name')}
                disabled
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="facility_fid"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Facility FID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="facility_fid"
                {...register('facility_fid')}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              {errors.facility_fid && (
                <p className="mt-1 text-sm text-red-600">{errors.facility_fid.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="facilityCode"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Facility Code
              </label>
              <input
                type="text"
                id="facilityCode"
                {...register('facility_code')}
                disabled
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="facilityRegistrationNumber"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Facility Registration Number
              </label>
              <input
                type="text"
                id="facilityRegistrationNumber"
                {...register('facility_registration_number')}
                disabled
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Location Details Section */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-700 mb-4 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Location Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="county" className="block text-sm font-medium text-gray-700 mb-1">
              County <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="county"
              {...register('county', { required: 'County is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.county && <p className="mt-1 text-sm text-red-600">{errors.county.message}</p>}
          </div>

          <div>
            <label htmlFor="subCounty" className="block text-sm font-medium text-gray-700 mb-1">
              Sub County <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="subCounty"
              {...register('sub_county', { required: 'Sub County is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.sub_county && (
              <p className="mt-1 text-sm text-red-600">{errors.sub_county.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="physicalAddress"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Physical Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="physicalAddress"
              {...register('physical_address', { required: 'Physical Address is required' })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
            {errors.physical_address && (
              <p className="mt-1 text-sm text-red-600">{errors.physical_address.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
              Industry <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="industry"
              {...register('industry', { required: 'Industry is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.industry && (
              <p className="mt-1 text-sm text-red-600">{errors.industry.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Contact Information Section */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Contact Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact_name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="contact_name"
              {...register('contact_name', { required: 'Full Name is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.contact_name && (
              <p className="mt-1 text-sm text-red-600">{errors.contact_name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact_telephone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="contact_telephone"
              placeholder="Enter 0712..."
              {...register('contact_telephone', { required: 'Phone Number is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.contact_telephone && (
              <p className="mt-1 text-sm text-red-600">{errors.contact_telephone.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact_person_email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="contact_person_email"
              {...register('contact_person_email', { required: 'Email Address is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.contact_person_email && (
              <p className="mt-1 text-sm text-red-600">{errors.contact_person_email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact_id_number"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              ID Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="contact_id_number"
              {...register('contact_id_number', { required: 'ID Number is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.contact_id_number && (
              <p className="mt-1 text-sm text-red-600">{errors.contact_id_number.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Error Alert and Submit Button */}
      <div className="mt-6">
        {newEntityError && (
          <div className="mb-4 p-4 border-l-4 border-red-500 bg-red-50 rounded">
            <div className="flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-red-500 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-red-700">{newEntityError}</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 bg-[#176BB1] hover:bg-[#2d93e6] text-white font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Processing...
            </div>
          ) : (
            'Next'
          )}
        </button>
      </div>
    </form>
  )
}

export default EntityDetails

{
  /* <div className="mb-3">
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
        </div> */
}
