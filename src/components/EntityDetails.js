import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk'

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

const EntityDetails = () => {
  const [activeTab, setActiveTab] = useState(1)
  const [selectedIndustry, setSelectedIndustry] = useState('')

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

  const industries = [
    {
      name: 'Public Healthcare Facility',
      description: 'Facilities providing healthcare services to the public',
    },
    {
      name: 'Private Healthcare Facility',
      description: 'Privately-owned healthcare facilities offering medical services',
    },
    {
      name: 'Health Informatics',
      description: 'Field focused on the management and analysis of health information',
    },
    {
      name: 'Data Analytics or Research',
      description: 'Analyzing health data and conducting research for insights',
    },
    {
      name: 'Non Governmental Organization(NGO)',
      description: 'Organizations working in healthcare without government control',
    },
    {
      name: 'Government Parastatal or Department',
      description: 'Government-affiliated organizations involved in healthcare',
    },
    {
      name: 'HealthTech or MedTech',
      description: 'Companies developing technology solutions for healthcare',
    },
  ]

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
    <CTabPanel className="py-3" aria-labelledby="facility-tab-pane" itemKey={3}>
      <CForm onSubmit={handleSubmit(submitContactDetails)}>
        <div className="flex justify-evenly flex-col w-5/6 m-auto ">
          <div className="max-w-1/3 border-1 p-2 bg-gray-100 m-2">
            <div className="mb-3">
              <CFormLabel htmlFor="organizationName">
                Organization Name <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormInput
                type="text"
                id="organizationName"
                // placeholder="Enter Organization Name"
                aria-label="organization name"
                {...register('organization_name', { required: 'This field is required' })}
              />
              {errors.organization_name && (
                <span className="text-red-600 text-sm">This field is required</span>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="industry">
                Industry <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormSelect
                id="industry"
                aria-label="Select Industry"
                onChange={handleIndustryChange}
                // value={selectedIndustry}
                {...register('industry', { required: true })}
              >
                <option value=""></option>
                {industries.map((industry, index) => (
                  <option key={index} value={industry.name}>
                    {industry.name}
                  </option>
                ))}
              </CFormSelect>
              {errors.industry && (
                <span className="text-red-600 text-sm">This field is required</span>
              )}
              {selectedIndustry && (
                <div className="text-sm text-gray-800 mt-2 mx-1 bg-blue-300 p-2 rounded-md text-wrap break-words">
                  {industries.find((industry) => industry.name === selectedIndustry)?.description}
                </div>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="kraPin">
                KRA PIN Number <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormInput
                type="text"
                id="kraPin"
                // placeholder="Enter KRA PIN"
                aria-label="kra pin number"
                {...register('pin_number', {
                  required: 'PIN Number is required',
                  pattern: {
                    value: /^[a-zA-Z0-9]{10}$/,
                    message: 'Enter a valid PIN number',
                  },
                })}
              />
              {errors.pin_number && (
                <span className="text-red-600 text-sm">{errors.pin_number.message}</span>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="kraPin">
                Business Type <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormInput
                type="text"
                id="BusinessType"
                // placeholder="Enter Business Type"
                aria-label="Business Type"
                {...register('business_type', { required: 'This field is required' })}
              />
              {errors.business_type && (
                <span className="text-red-600 text-sm">{errors.business_type.message}</span>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="dateOfRegistration">
                Date of Registration <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormInput
                type="date"
                id="dateOfRegistration"
                {...register('date_of_registration', {
                  required: 'This field is required',
                })}
              />
              {errors.date_of_registration && (
                <span className="text-red-600 text-sm">{errors.date_of_registration.required}</span>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="physicalAddress">
                Physical Address <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormTextarea
                id="physicalAddress"
                rows={3}
                {...register('physical_address', { required: 'This field is required' })}
              />
              {errors.physical_address && (
                <span className="text-red-600 text-sm">This field is required</span>
              )}
            </div>

            <div className="mb-3">
              <CFormLabel htmlFor="officeEmail">
                Official Email <span className="text-red-600 text-md">*</span>
              </CFormLabel>
              <CFormInput
                type="email"
                id="officeEmail"
                // placeholder="name@example.com"
                aria-label="office email"
                {...register('office_email', {
                  required: 'This field is required',
                })}
              />
              {errors.office_email && (
                <span className="text-red-600 text-sm">{errors.office_email.message}</span>
              )}
            </div>
            <div className="mb-3">
              <CFormLabel htmlFor="officePhoneNumber">
                Official Phone Number <span className="text-red-600 text-sm">*</span>
              </CFormLabel>
              <CFormInput
                type="tel"
                id="officePhoneNumber"
                placeholder="254xxxxxxxxx"
                aria-label="official phone number"
                {...register('telephone_no', {
                  required: 'This field is required',
                  pattern: {
                    value: /^\d{12}$/,
                    message: 'Enter a valid phone number including the country code',
                  },
                })}
              />
              {errors.telephone_no && (
                <span className="text-red-600 text-sm">{errors.telephone_no.message}</span>
              )}
            </div>
          </div>
          {/* Official Contact Details */}
          <div className="max-w-1/3 border-1 p-2 bg-gray-100 m-2">
            <div className="flex flex-col justify-center">
              <div className="mb-3">
                <CFormLabel htmlFor="primaryFirstName">
                  Full Names <span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CFormInput
                  type="text"
                  id="contact_name"
                  aria-label="contact_name"
                  {...register('contact_name', { required: true })}
                />
                {errors.contact_name && (
                  <span className="text-red-600 text-sm">This is a required field</span>
                )}
              </div>

              <div className="mb-3">
                <CFormLabel htmlFor="primaryContactEmail">
                  Contact Email <span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CFormInput
                  type="email"
                  id="primaryContactEmail"
                  aria-label="primary contact email"
                  {...register('contact_person_email', {
                    required: true,
                    pattern: /^\S+@\S+$/i,
                  })}
                />
                {errors.contact_person_email && (
                  <span className="text-red-600 text-sm">This is a required field</span>
                )}
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="primaryOfficialNumber">
                  Official Number <span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CFormInput
                  type="tel"
                  placeholder="254xxxxxxxxx"
                  id="primaryOfficialNumber"
                  aria-label="primary official number"
                  {...register('contact_telephone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\d{12}$/,
                      message: 'Enter a valid phone number with country code',
                    },
                  })}
                />
                {errors.contact_telephone && (
                  <span className="text-red-600 text-sm">{errors.contact_telephone.message}</span>
                )}
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="primaryRole">
                  Role <span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CFormSelect
                  id="primaryRole"
                  aria-label="primary role"
                  {...register('role', { required: true })}
                >
                  <option value="">Select a Role</option>
                  <option value="manager">Manager</option>
                  <option value="supervisor">Supervisor</option>
                  <option value="staff">Staff</option>
                </CFormSelect>
                {errors.role && (
                  <span className="text-red-600 text-sm">This field is required</span>
                )}
              </div>
            </div>
          </div>

          {/* Application Selecttion */}
          {/* <div className="mb-3 border-1 p-2 bg-gray-100 m-2">
            <CFormLabel htmlFor="primaryFirstName">
              Application Name <span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <CFormInput
              type="text"
              id="application_name"
              aria-label="application_name"
              {...register('application_name', { required: true })}
            />
            {errors.contact_name && (
              <span className="text-red-600 text-sm">This is a required field</span>
            )}
          </div> */}

          <CButton type="submit" color="primary" className="w-full py-2">
            Confirm
          </CButton>
        </div>
      </CForm>
    </CTabPanel>
  )
}

export default EntityDetails
