import React, { useEffect, useState } from 'react'
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk'
import _nav from '../../../_nav'
import CIcon from '@coreui/icons-react'
import {
  CCol,
  CToaster,
  CCard,
  CCardBody,
  CCardHeader,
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
import CustomFetcher from '../../../components/CustomFetcher'
import { cilCheckCircle } from '@coreui/icons'
import { useForm } from 'react-hook-form'

const Kyc = () => {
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
    // return <div>Loading...</div>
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
    <CCol xs={12} className="m-auto">
      <CCard className="mb-4">
        <CCardBody>
          <CTabs activeItemKey={1} className="border-0">
            <CTabList variant="tabs">
              <CTab aria-controls="facility-tab-pane" itemKey={1}>
                Entity Search
              </CTab>
              <CTab aria-controls="facility-tab-pane" itemKey={2}>
                Entity Details
              </CTab>

              <CTab aria-controls="contact-tab-pane" itemKey={3}>
                Active Account
              </CTab>
            </CTabList>
            <CTabContent>
              {/* Fetch Organization ID */}
              <CTabPanel className="py-3" aria-labelledby="facility-tab-pane" itemKey={1}>
                <CForm onSubmit={handleSubmit(handleFetchOrganizationDetails)}>
                  <div className="my-2 mt-2 text-left">
                    <CFormLabel>Organization ID</CFormLabel>
                    <CFormInput
                      placeholder="Enter the organization ID"
                      {...register('uat_organization_name', { required: true })}
                    />
                    <CAlert color="info" className="mt-4">
                      <p>
                        Each set of production credentials will be limited to <strong>one</strong>{' '}
                        application only. You can request as many credentials as needed for as many
                        applications as you have.
                      </p>
                      <p>
                        You will be required to obtain verification to view this organization's
                        information through an OTP prompt sent to the Business or System
                        Adinistrator for this organization.
                      </p>
                    </CAlert>
                  </div>
                  <CButton type="submit" color="primary" className="w-full py-2">
                    Proceed
                  </CButton>
                </CForm>
              </CTabPanel>

              {/* Facility Details Data */}
              <CTabPanel className="py-3" aria-labelledby="facility-tab-pane" itemKey={2}>
                <CForm onSubmit={handleSubmit(submitContactDetails)}>
                  <div className="flex justify-evenly flex-col w-5/6 m-auto">
                    <div className="max-w-1/3">
                      <div className="mb-3">
                        <CFormLabel htmlFor="organizationName">
                          Organization Name <span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          id="organizationName"
                          placeholder="Enter Organization Name"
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
                          <option value="">Select an Industry</option>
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
                            {
                              industries.find((industry) => industry.name === selectedIndustry)
                                ?.description
                            }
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
                          placeholder="Enter KRA PIN"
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
                          placeholder="Enter Business Type"
                          aria-label="Business Type"
                          {...register('business_type', { required: 'This field is required' })}
                        />
                        {errors.business_type && (
                          <span className="text-red-600 text-sm">
                            {errors.business_type.message}
                          </span>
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
                          <span className="text-red-600 text-sm">
                            {errors.date_of_registration.required}
                          </span>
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
                    </div>
                    <div className="max-w-1/3">
                      <div className="mb-3">
                        <CFormLabel htmlFor="officeEmail">
                          Official Email <span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          id="officeEmail"
                          placeholder="name@example.com"
                          aria-label="office email"
                          {...register('office_email', {
                            required: 'This field is required',
                            pattern: {
                              value: /^\S+@\S+$/i,
                              message: 'Enter a valid email',
                            },
                          })}
                        />
                        {errors.office_email && (
                          <span className="text-red-600 text-sm">
                            {errors.office_email.message}
                          </span>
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
                          <span className="text-red-600 text-sm">
                            {errors.telephone_no.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="max-w-1/3">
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
                            <span className="text-red-600 text-sm">
                              {errors.contact_telephone.message}
                            </span>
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
                    <CButton type="submit" color="primary" className="w-full py-2">
                      Confirm
                    </CButton>
                  </div>
                </CForm>
              </CTabPanel>

              {/* Contact Person Details Data */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={3}>
                <CForm onSubmit={handleSubmit(accountActivationHandler)}>
                  <CFormCheck
                    type="checkbox"
                    id="Active"
                    label="Deactivate"
                    {...register('active')}
                  />

                  <CButton type="submit" color="primary">
                    Submit
                  </CButton>
                </CForm>
              </CTabPanel>
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default Kyc

// db.createDoc('HIE Client', {
//   industry: data.industry,
//   organization_name: data.organization_name,
//   description_of_services_offered: data.description_of_services_offered,
//   physical_address: data.physical_address,
//   pin_number: data.pin_number,
//   business_type: data.business_type,
//   date_of_registration: data.date_of_registration,
//   contact_name: data.contact_name,
//   contact_person_email: data.contact_person_email,
//   contact_telephone: data.contact_telephone,
// })
//   .then((doc) => console.log(doc))
//   .catch((error) => console.error(error))

{
  /* Contact Person Details Data */
}
//  <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={2}>
//  <div className="py-3 flex flex-row justify-center">
//    {/* Primary Contact */}
//    <div className="flex flex-col justify-start align-middle items-start w-1/3 mx-8 border-1 border-gray-250 rounded-lg p-4">
//      <p className="font-semibold text-xl text-primary">Primary Contact</p>
//      <div className="w-full">
//        <div className="mb-3">
//          <CFormLabel htmlFor="primaryFirstName">
//            Full Names <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="text"
//            id="contact_name"
//            aria-label="contact_name"
//            {...register('contact_name', { required: true })}
//          />
//          {errors.contact_name && (
//            <span className="text-red-600 text-sm">This is a required field</span>
//          )}
//        </div>

//        <div className="mb-3">
//          <CFormLabel htmlFor="primaryContactEmail">
//            Contact Email <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="email"
//            id="primaryContactEmail"
//            aria-label="primary contact email"
//            {...register('contact_person_email', {
//              required: true,
//              pattern: /^\S+@\S+$/i,
//            })}
//          />
//          {errors.contact_person_email && (
//            <span className="text-red-600 text-sm">This is a required field</span>
//          )}
//        </div>
//        <div className="mb-3">
//          <CFormLabel htmlFor="primaryOfficialNumber">
//            Official Number <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="tel"
//            placeholder="254xxxxxxxxx"
//            id="primaryOfficialNumber"
//            aria-label="primary official number"
//            {...register('contact_telephone', {
//              required: 'Phone number is required',
//              pattern: {
//                value: /^\d{12}$/,
//                message: 'Enter a valid phone number with country code',
//              },
//            })}
//          />
//          {errors.contact_telephone && (
//            <span className="text-red-600 text-sm">
//              {errors.contact_telephone.message}
//            </span>
//          )}
//        </div>
//        <div className="mb-3">
//          <CFormLabel htmlFor="primaryRole">
//            Role <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormSelect
//            id="primaryRole"
//            aria-label="primary role"
//            {...register('role', { required: true })}
//          >
//            <option value="">Select a Role</option>
//            <option value="manager">Manager</option>
//            <option value="supervisor">Supervisor</option>
//            <option value="staff">Staff</option>
//          </CFormSelect>
//          {errors.role && (
//            <span className="text-red-600 text-sm">This field is required</span>
//          )}
//        </div>
//      </div>
//    </div>

//    {/* Secondary Contact */}
//    <div className="flex flex-col justify-start items-start w-1/3 mx-8 border-1 border-gray-250 rounded-lg p-4">
//      <p className="font-semibold text-xl text-primary">Secondary Contact</p>
//      <div className="w-full">
//        <div className="mb-3">
//          <CFormLabel htmlFor="secondaryFirstName">
//            Full Names <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="text"
//            id="secondaryFirstName"
//            aria-label="secondary first name"
//            {...register('secondaryContact.secondary_contact_fullnames', {
//              required: false,
//            })}
//          />
//          {errors.secondaryContact?.firstName && (
//            <span className="text-red-600 text-sm">This field is required</span>
//          )}
//        </div>
//        <div className="mb-3">
//          <CFormLabel htmlFor="secondaryContactEmail">
//            Contact Email <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="email"
//            id="secondaryContactEmail"
//            aria-label="secondary contact email"
//            {...register('secondaryContact.contactEmail', {
//              required: false,
//              pattern: /^\S+@\S+$/i,
//            })}
//          />
//          {errors.secondaryContact?.contactEmail && (
//            <span className="text-red-600 text-sm">
//              This field is required and must be a valid email
//            </span>
//          )}
//        </div>
//        <div className="mb-3">
//          <CFormLabel htmlFor="secondaryOfficialNumber">
//            Official Number <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormInput
//            type="tel"
//            id="secondaryOfficialNumber"
//            placeholder="254xxxxxxxxx"
//            aria-label="secondary official number"
//            {...register('secondaryContact.officialNumber', {
//              required: false,
//              pattern: {
//                value: /^\d{12}$/,
//                message:
//                  'Phone number must be a 12-digit number including the country code',
//              },
//            })}
//          />
//          {errors.secondaryContact?.officialNumber && (
//            <span className="text-red-600 text-sm">
//              Please enter a valid number with country code
//            </span>
//          )}
//        </div>
//        <div className="mb-3">
//          <CFormLabel htmlFor="secondaryRole">
//            Role <span className="text-red-600 text-md">*</span>
//          </CFormLabel>
//          <CFormSelect
//            id="secondaryRole"
//            aria-label="secondary role"
//            {...register('secondaryContact.role', { required: false })}
//          >
//            <option value="">Select a Role</option>
//            <option value="manager">Manager</option>
//            <option value="supervisor">Supervisor</option>
//            <option value="staff">Staff</option>
//          </CFormSelect>
//          {errors.secondaryContact?.role && (
//            <span className="text-red-600 text-sm">This field is required</span>
//          )}
//        </div>
//      </div>
//    </div>
//  </div>
//  <div className="flex m-auto w-3/4 justify-end">
//    <CButton
//      onClick={handleSubmit(submitContactDetails)}
//      type="submit"
//      color="primary"
//      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//    >
//      Save
//      <CIcon customClassName="sidebar-brand-full" icon={cilCheckCircle} height={25} />
//    </CButton>
//  </div>
// </CTabPanel>
