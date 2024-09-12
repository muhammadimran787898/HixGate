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
import { toastNotification } from '../utils/ToastNotifications'
import { extractUserError, extractResponseError } from '../utils/ExractErrors'
import { useAtom } from 'jotai'
import { facilityDataAtom } from './atoms/Atoms'
import maskData from './DataMasking'
import { getCookie } from './Cookies'

const EntityDetails = ({ currentStep, setCurrentStep }) => {
  const [facilityDataResponse] = useAtom(facilityDataAtom)
  const facilityData = facilityDataResponse.message[0]
  const maskedFacilityData = maskData(facilityData)
  const [isLoading, setIsLoading] = useState(false)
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

  const encodedCredentials = btoa(
    `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
  )

  const onSubmit = async (data) => {
    setIsLoading(true)

    // console.log('Form data:', facilityData)
    let contact_phone = data.contact_telephone
    let telephone_no = facilityData.telephone_no

    if (contact_phone.startsWith('0')) {
      contact_phone = `+254${contact_phone.slice(1)}`
    }

    if (telephone_no.startsWith('0')) {
      telephone_no = `+254${telephone_no.slice(1)}`
    }

    const facility_user = getCookie('loggedInUserEmail')
    const updatedFacilityData = {
      ...facilityData,
      contact_name: data.contact_name,
      contact_id_number: data.contact_id_number,
      contact_person_email: data.contact_person_email,
      contact_telephone: contact_phone,
      telephone_no: telephone_no,
      user: getCookie('loggedInUserEmail'),
    }

    // console.log(updatedFacilityData)

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/api/method/hie_castle.hie_castle.api.doctype_apis.create_client`,
        updatedFacilityData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
          },
        },
      )
      console.log('API Response:', response)
      if (response.status === 200) {
        setCurrentStep(currentStep + 1)
      }
    } catch (error) {
      console.error('Failed to submit faility details:', error)
      let extractederror = extractResponseError(error)
      setNewEntityError(extractederror)
      toastNotification(extractederror, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  //   {
  //     "data": {
  //         "message": 0,
  //         "_server_messages": "[\"{\\\"message\\\": \\\"User permissions will not be added since current user is Administrator\\\", \\\"title\\\": \\\"Message\\\"}\"]"
  //     },
  //     "status": 200,
  //     "statusText": "OK",
  //     "headers": {
  //         "content-length": "170",
  //         "content-type": "application/json"
  //     },
  //     "config": {
  //         "transitional": {
  //             "silentJSONParsing": true,
  //             "forcedJSONParsing": true,
  //             "clarifyTimeoutError": false
  //         },
  //         "adapter": [
  //             "xhr",
  //             "http",
  //             "fetch"
  //         ],
  //         "transformRequest": [
  //             null
  //         ],
  //         "transformResponse": [
  //             null
  //         ],
  //         "timeout": 0,
  //         "xsrfCookieName": "XSRF-TOKEN",
  //         "xsrfHeaderName": "X-XSRF-TOKEN",
  //         "maxContentLength": -1,
  //         "maxBodyLength": -1,
  //         "env": {},
  //         "headers": {
  //             "Accept": "application/json, text/plain, */*",
  //             "Content-Type": "application/json",
  //             "Authorization": "token b4712fd484fa532:4399e28be688705"
  //         },
  //         "method": "post",
  //         "url": "http://localhost:3001/api/hiecastle/api/method/hie_castle.hie_castle.api.doctype_apis.create_client",
  //         "data": "{\"name\":\"Olive Tree Hospital\",\"facility_name\":\"Olive Tree Hospital\",\"industry\":\"Private Healthcare Facility\",\"parent_location\":null,\"is_group\":0,\"root_parent\":\"\",\"facility_code\":\"13134\",\"facility_registration_number\":\"13134\",\"facility_owner\":\"Private Practice - Private Institution Academic\",\"facility_owner_id_number\":\"OIU8R9U398\",\"kra_pin\":\"IWJEIWHNF\",\"finsprint_wallet_id\":null,\"telephone_no\":\"+254700562291\",\"official_email\":\"mich@mail.com\",\"physical_address\":\"nai\",\"county\":\"Nairobi\",\"sub_county\":\"Langata\",\"contact_name\":\"Michelle Mwangi\",\"contact_id_number\":\"098765\",\"contact_person_email\":\"michellemwangim@gmail.com\",\"contact_telephone\":\"+254700562291\"}"
  //     },
  //     "request": {}
  // }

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
      <div className="w-full p-2">
        <h5>Facility Contact Details</h5>
        <div className="flex flex-wrap -mx-2 mb-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="contact_name">Contact Name</CFormLabel>
            <CFormInput type="text" id="contact_name" {...register('contact_name')} required />
          </div>
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="contact_id_number">Contact ID Number</CFormLabel>
            <CFormInput
              type="text"
              id="contact_id_number"
              {...register('contact_id_number')}
              required
            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-2 mb-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="contact_person_email">Contact Email</CFormLabel>
            <CFormInput
              type="email"
              id="contact_person_email"
              {...register('contact_person_email')}
              required
            />
          </div>
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="contact_telephone">Contact Telephone</CFormLabel>
            <CFormInput
              type="text"
              id="contact_telephone"
              {...register('contact_telephone')}
              placeholder="Enter 0712..."
              required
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
