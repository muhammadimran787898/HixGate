import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import useSWR from 'swr'
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk'
import CustomFetcher from './CustomFetcher'

import {
  CCol,
  CCard,
  CCardBody,
  CAlert,
  CTab,
  CTabContent,
  CTabList,
  CTabPanel,
  CTabs,
  CButton,
  CForm,
  CFormInput,
  CFormLabel,
  CFormTextarea,
  CFormSelect,
  CFormCheck,
} from '@coreui/react'
import { industries, facilityData } from '../dummyData/dummyData'

const EntityDetails = ({ handleNext }) => {
  const [activeTab, setActiveTab] = useState(1)
  const [selectedIndustry, setSelectedIndustry] = useState('')

  // const { data: fetchedFacilityData, error: facilityError } = useSWR(
  //   'YOUR_API_ENDPOINT',
  //   CustomFetcher,
  // )
  // const { data: fetchedIndustries, error: industriesError } = useSWR(
  //   'YOUR_INDUSTRIES_API_ENDPOINT',
  //   CustomFetcher,
  // )

  // if (facilityError || industriesError) return <CAlert color="red">Failed to load</CAlert>
  // if (!facilityData || !industries) return <CAlert>Loading...</CAlert>

  // ------------------------- CRUD USING REACT FRAPPE SDK---------------------
  const { data, error, isLoading } = useFrappeGetDocList('HIE Client', {
    fields: ['industry', 'organization_name'],
    filters: [],
    orFilters: [],
    limit_start: 0,
    limit: 10,
    orderBy: {
      field: 'creation',
      order: 'desc',
    },
    asDict: false,
  })

  useEffect(() => {
    if (data) {
      console.log('Data received using Frappe-React-SDK:', data)
    }
    if (error) {
      console.error('Error:', error)
    }
  }, [data, error])

  if (isLoading) {
    console.log('Loading...')
  }

  // ----------------- FORM HANDLING --------------
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    trigger,
    getValues,
  } = useForm()

  // ------------------ POST REQUEST ----------------------
  const { createDoc, loading, postError, isCompleted, reset } = useFrappeCreateDoc()

  const submitContactDetails = (data) => {
    console.log(data)

    try {
      const formattedData = {
        ...data,
        telephone_no: `+${data.telephone_no.slice(0, 3)}-${data.telephone_no.slice(3)}`,
        contact_telephone: `+${data.contact_telephone.slice(0, 3)}-${data.contact_telephone.slice(3)}`,
      }
      const result = createDoc('HIE Client', formattedData)
      console.log(result)
      handleNext()
    } catch (e) {
      console.error('Error creating document:', postError)
    } finally {
      console.log('finally')
    }
  }

  const handleInputChange = (e, section, field) => {
    const value = e.target.value
    setFormValues((prevValues) => ({
      ...prevValues,
      [section]: {
        ...prevValues[section],
        [field]: value,
      },
    }))
  }
  const handleNextTab = () => {
    console.log(`Switching to tab: ${activeTab + 1}`)
    setActiveTab((prevActiveTab) => prevActiveTab + 1) // Functional update pattern
  }

  const handlePrevTab = () => {
    console.log(`Switching to tab: ${activeTab - 1}`)
    setActiveTab((prevActiveTab) => Math.max(prevActiveTab - 1, 1)) // Prevent going below tab 1
  }

  const handleFetchOrganizationDetails = () => {
    console.log('Fetch data')
  }

  const handleIndustryChange = (e) => {
    const selectedValue = e.target.value
    console.log(selectedValue)
    setSelectedIndustry(selectedValue)
    setValue('industry', selectedValue)
  }

  const accountActivationHandler = async (data) => {
    const testingData = {
      email: 'scm@mail.com',
    }
    const url = `${import.meta.env.VITE_FRAPPE_SERVER_BASE_URL}/api/method/hie_castle.hie_castle.api.user.deactivate_user`
    try {
      const response = await fetcher(url, token, testingData)
      console.log('Response:', response)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <form className="flex flex-wrap justify-between w-full m-auto">
      <div className="w-full md:w-1/2 p-2">
        <div className="mb-3">
          <CFormLabel htmlFor="name">Name</CFormLabel>
          <CFormInput type="text" id="name" value={facilityData.name} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityName">Facility Name</CFormLabel>
          <CFormInput type="text" id="facilityName" value={facilityData.facility_name} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="industry">Industry</CFormLabel>
          <CFormSelect
            id="industry"
            value={selectedIndustry}
            onChange={handleIndustryChange}
            {...register('industry', { required: 'Industry is required' })}
          >
            <option value="">Select Industry</option>
            {industries.map((industry, index) => (
              <option key={index} value={industry.name}>
                {industry.name}
              </option>
            ))}
          </CFormSelect>
          {errors.industry && <span className="text-danger">{errors.industry.message}</span>}
          {selectedIndustry && (
            <div className="text-sm text-muted mt-2">
              {industries.find((industry) => industry.name === selectedIndustry)?.description}
            </div>
          )}
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="parentLocation">Parent Location</CFormLabel>
          <CFormInput
            type="text"
            id="parentLocation"
            value={facilityData.parent_location}
            readOnly
          />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="rootParent">Root Parent</CFormLabel>
          <CFormInput type="text" id="rootParent" value={facilityData.root_parent} readOnly />
        </div>
      </div>
      <div className="w-full md:w-1/2 p-2">
        <div className="mb-3">
          <CFormLabel htmlFor="facilityCode">Facility Code</CFormLabel>
          <CFormInput type="text" id="facilityCode" value={facilityData.facility_code} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityRegistrationNumber">Facility Registration Number</CFormLabel>
          <CFormInput
            type="text"
            id="facilityRegistrationNumber"
            value={facilityData.facility_registration_number}
            readOnly
          />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityOwner">Facility Owner</CFormLabel>
          <CFormInput type="text" id="facilityOwner" value={facilityData.facility_owner} readOnly />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="facilityOwnerIdNumber">Facility Owner ID Number</CFormLabel>
          <CFormInput
            type="text"
            id="facilityOwnerIdNumber"
            value={facilityData.facility_owner_id_number}
            readOnly
          />
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="kraPinNumber">KRA PIN Number</CFormLabel>
          <CFormInput type="text" id="kraPinNumber" value={facilityData.kra_pin} readOnly />
        </div>
      </div>
      <div className="w-full p-2">
        <div className="flex flex-wrap -mx-2 mb-3">
          <div className="w-full md:w-1/2 px-2 mb-3 md:mb-0">
            <CFormLabel htmlFor="county">County</CFormLabel>
            <CFormInput type="text" id="county" value={facilityData.county} readOnly />
          </div>
          <div className="w-full md:w-1/2 px-2">
            <CFormLabel htmlFor="subCounty">Sub County</CFormLabel>
            <CFormInput type="text" id="subCounty" value={facilityData.sub_county} readOnly />
          </div>
        </div>
        <div className="mb-3">
          <CFormLabel htmlFor="physicalAddress">Physical Address</CFormLabel>
          <CFormTextarea
            id="physicalAddress"
            value={facilityData.physical_address}
            readOnly
            rows={2}
          />
        </div>
      </div>
    </form>
  )
}

export default EntityDetails

{
  /* <CButton type="submit" color="primary" className="w-full py-2">
        Confirm
      </CButton> */
}
