import React, { useEffect, useState } from 'react'
import { useFrappeGetDoc, useFrappeGetDocList } from 'frappe-react-sdk'
import useSWR from 'swr'
import _nav from '../../../_nav'
import CIcon from '@coreui/icons-react'
import {
  CCol,
  CToaster,
  CCard,
  CCardBody,
  CCardHeader,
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
  CToastBody,
  CToast,
  CToastHeader,
  CCardImage,
  CCardTitle,
  CCardText,
  CListGroup,
  CListGroupItem,
  CCardLink,
} from '@coreui/react'

import {
  cilLibraryAdd,
  cilCopy,
  cilArrowRight,
  cilFlightTakeoff,
  cilChevronCircleRightAlt,
  cilChevronCircleLeftAlt,
} from '@coreui/icons'
import { useForm, useFieldArray } from 'react-hook-form'

const Kyc = () => {
  const [activeTab, setActiveTab] = useState(1)
  const currentDate = new Date().toISOString().split('T')[0]
  const [selectedIndustry, setSelectedIndustry] = useState('')

  console.log(activeTab)
  // ------------------------- USING REACT FRAPPER SDK---------------------
  const { data, error, isLoading } = useFrappeGetDocList(
    'HIE Client', // The DocType you want to fetch
    // 'Tiberbu', // The name of the document you want to fetch
    {
      /** Fields to be fetched - Optional */
      fields: ['industry', 'organization_name'],
      /** Filters to be applied - SQL AND operation */
      filters: [],
      /** Filters to be applied - SQL OR operation */
      orFilters: [],
      /** Fetch from nth document in filtered and sorted list. Used for pagination  */
      limit_start: 0,
      /** Number of documents to be fetched. Default is 20  */
      limit: 10,
      /** Sort results by field and order  */
      orderBy: {
        field: 'creation',
        order: 'desc',
      },
      /** Fetch documents as a dictionary */
      asDict: false,
    },
  )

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

  // ------------------------- USING USESWR ---------------------
  const serverurl = import.meta.env.VITE_FRAPPE_BASE_URL
  const localURL = `${serverurl}/api/v2/document/HIE%20Client?fields=["*"]`
  const apiKey = import.meta.env.VITE_API_KEY
  const apiSecret = import.meta.env.VITE_API_SECRET

  const fetcher = async (url) => {
    const response = await fetch(url, {
      headers: {
        Authorization: `token ${apiKey}:${apiSecret}`,
      },
    })

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    return response.json() // Return the JSON response
  }

  const { data: dataSWR, error: errorSWR } = useSWR(localURL, fetcher)

  useEffect(() => {
    if (dataSWR) {
      console.log('Data received using useSWR:', dataSWR)
    }
  }, [dataSWR])

  if (errorSWR) {
    console.log(errorSWR)
  } else if (!dataSWR) {
    console.log('Loading')
  } else {
    // console.log('else clause')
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

  const onSubmit = (data) => {
    console.log('data') // Handle submission logic here
    //   db.createDoc('HIE Client', {
    //     industry: data.industry,
    //     organization_name: data.organization_name,
    //     description_of_services_offered: data.description_of_services_offered,
    //     physical_address: data.physical_address,
    //     pin_number: data.pin_number,
    //     business_type: data.business_type,
    //     date_of_registration: data.date_of_registration,
    //     contact_name: data.contact_name,
    //     contact_person_email: data.contact_person_email,
    //     contact_telephone: data.contact_telephone
    //   })
    //     .then((doc) => console.log(doc))
    //     .catch((error) => console.error(error))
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
    setSelectedIndustry(e.target.value)
  }

  return (
    <CCol xs={12} className="m-auto">
      <CCard className="mb-4">
        <CCardHeader>
          <strong>Client Details</strong>
        </CCardHeader>
        <CCardBody>
          <p className="text-body-secondary small">
            Kindly fill the information below as part of KYC
          </p>
          <CTabs activeItemKey={activeTab} onActiveItemChange={setActiveTab}>
            <CTabList variant="underline-border">
              <CTab aria-controls="facility-tab-pane" itemKey={1}>
                Entity Details
              </CTab>
              <CTab aria-controls="contact-tab-pane" itemKey={2}>
                Contact Persons Details
              </CTab>
            </CTabList>
            <CTabContent>
              {/* Facility Details Data */}
              <CTabPanel className="py-3" aria-labelledby="facility-tab-pane" itemKey={1}>
                <CForm onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex justify-evenly ">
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
                          {...register('organization_name', { required: true })}
                        />
                        {errors.organizationName && (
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
                          value={selectedIndustry}
                          required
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
                        <CFormLabel htmlFor="physicalAddress">
                          Physical Address <span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CFormTextarea
                          id="physicalAddress"
                          rows={3}
                          {...register('physical_address', { required: true })}
                        />
                        {errors.physicalAddress && (
                          <span className="text-red-600 text-sm">This field is required</span>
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
                          {...register('pin_number', { required: true })}
                        />
                        {errors.kraPin && (
                          <span className="text-red-600 text-sm">This field is required</span>
                        )}
                      </div>
                    </div>
                    <div className="max-w-1/3">
                      <div className="mb-3">
                        <CFormLabel htmlFor="officeEmail">
                          Office Email <span className="text-red-600 text-sm">*</span>
                        </CFormLabel>
                        <CFormInput
                          type="text"
                          id="officeEmail"
                          placeholder="name@example.com"
                          aria-label="office email"
                          {...register('office_email', { required: true, pattern: /^\S+@\S+$/i })}
                        />
                        {errors.officeEmail && (
                          <span className="text-red-600 text-sm">
                            This field is required and must be a valid email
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
                          placeholder="Enter Phone Number"
                          aria-label="official phone number"
                          {...register('telephone_no', {
                            required: true,
                            pattern: /^\d{10}$/,
                          })}
                        />
                        {errors.officePhoneNumber && (
                          <span className="text-red-600 text-sm">
                            This field is required and must be a valid phone number
                          </span>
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
                          {...register('business_type', { required: true })}
                        />
                        {errors.kraPin && (
                          <span className="text-red-600 text-sm">This field is required</span>
                        )}
                      </div>
                      <div className="mb-3">
                        <CFormLabel htmlFor="dateOfRegistration">
                          Date of Registration <span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CFormInput
                          type="date"
                          id="dateOfRegistration"
                          {...register('pin_number', { required: true })}
                        />
                        {errors.dateOfRegistration && (
                          <span className="text-red-600 text-sm">This field is required</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CForm>
              </CTabPanel>

              {/* Contact Person Details Data */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={2}>
                <CForm onSubmit={handleSubmit(onSubmit)}>
                  <div className="py-3 flex flex-row justify-center">
                    {/* Primary Contact */}
                    <div className="flex flex-col justify-start align-middle items-start w-1/3 mx-8 border-1 border-gray-250 rounded-lg p-4">
                      <p className="font-semibold text-xl text-primary">Primary Contact</p>
                      <div className="w-full">
                        <div className="mb-3">
                          <CFormLabel htmlFor="primaryFirstName">
                            Full Names <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormInput
                            type="text"
                            id="primaryFirstName"
                            aria-label="primary first name"
                            {...register('primaryContact.contact_name', { required: true })}
                          />
                          {errors.primaryContact?.firstName && (
                            <span className="text-red-600 text-sm">This field is required</span>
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
                            {...register('primaryContact.contact_person_email', {
                              required: true,
                              pattern: /^\S+@\S+$/i,
                            })}
                          />
                          {errors.primaryContact?.contactEmail && (
                            <span className="text-red-600 text-sm">
                              This field is required and must be a valid email
                            </span>
                          )}
                        </div>
                        <div className="mb-3">
                          <CFormLabel htmlFor="primaryOfficialNumber">
                            Official Number <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormInput
                            type="tel"
                            id="primaryOfficialNumber"
                            aria-label="primary official number"
                            {...register('primaryContact.contact_telephone', {
                              required: true,
                              pattern: /^\d{10}$/, // This validates only 10 digits
                            })}
                          />
                          {errors.primaryContact?.officialNumber && (
                            <span className="text-red-600 text-sm">
                              This field is required and must be a valid phone number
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
                            {...register('primaryContact.role', { required: true })}
                          >
                            <option value="">Select a Role</option>
                            <option value="manager">Manager</option>
                            <option value="supervisor">Supervisor</option>
                            <option value="staff">Staff</option>
                          </CFormSelect>
                          {errors.primaryContact?.role && (
                            <span className="text-red-600 text-sm">This field is required</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Secondary Contact */}
                    <div className="flex flex-col justify-start items-start w-1/3 mx-8 border-1 border-gray-250 rounded-lg p-4">
                      <p className="font-semibold text-xl text-primary">Secondary Contact</p>
                      <div className="w-full">
                        <div className="mb-3">
                          <CFormLabel htmlFor="secondaryFirstName">
                            Full Names <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormInput
                            type="text"
                            id="secondaryFirstName"
                            aria-label="secondary first name"
                            {...register('secondaryContact.secondary_contact_fullnames', {
                              required: true,
                            })}
                          />
                          {errors.secondaryContact?.firstName && (
                            <span className="text-red-600 text-sm">This field is required</span>
                          )}
                        </div>
                        <div className="mb-3">
                          <CFormLabel htmlFor="secondaryContactEmail">
                            Contact Email <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormInput
                            type="email"
                            id="secondaryContactEmail"
                            aria-label="secondary contact email"
                            {...register('secondaryContact.contactEmail', {
                              required: true,
                              pattern: /^\S+@\S+$/i,
                            })}
                          />
                          {errors.secondaryContact?.contactEmail && (
                            <span className="text-red-600 text-sm">
                              This field is required and must be a valid email
                            </span>
                          )}
                        </div>
                        <div className="mb-3">
                          <CFormLabel htmlFor="secondaryOfficialNumber">
                            Official Number <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormInput
                            type="tel"
                            id="secondaryOfficialNumber"
                            aria-label="secondary official number"
                            {...register('secondaryContact.officialNumber', {
                              required: true,
                              pattern: /^\d{10}$/,
                            })}
                          />
                          {errors.secondaryContact?.officialNumber && (
                            <span className="text-red-600 text-sm">
                              This field is required and must be a valid phone number
                            </span>
                          )}
                        </div>
                        <div className="mb-3">
                          <CFormLabel htmlFor="secondaryRole">
                            Role <span className="text-red-600 text-md">*</span>
                          </CFormLabel>
                          <CFormSelect
                            id="secondaryRole"
                            aria-label="secondary role"
                            {...register('secondaryContact.role', { required: true })}
                          >
                            <option value="">Select a Role</option>
                            <option value="manager">Manager</option>
                            <option value="supervisor">Supervisor</option>
                            <option value="staff">Staff</option>
                          </CFormSelect>
                          {errors.secondaryContact?.role && (
                            <span className="text-red-600 text-sm">This field is required</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex m-auto w-3/4 justify-end">
                    <CButton
                      color="primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      Submit
                      <CIcon
                        customClassName="sidebar-brand-full"
                        icon="cil-chevron-circle-right-alt"
                        height={25}
                      />
                    </CButton>
                  </div>

                  {/* Submission Data */}
                  <CTabPanel className="py-3" aria-labelledby="submission-tab-pane" itemKey={3}>
                    <div className="flex m-auto w-3/4 justify-end">
                      <CButton
                        color="primary"
                        onClick={handleSubmit(onSubmit)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginRight: '2rem',
                        }}
                      >
                        Submit
                        <CIcon
                          customClassName="sidebar-brand-full"
                          icon="cil-chevron-circle-right-alt"
                          height={25}
                        />
                      </CButton>
                    </div>
                  </CTabPanel>

                  {/* <div className="flex m-auto w-3/4 justify-end mt-4">
                    <CButton
                      color="primary"
                      onClick={handlePrevTab}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '5px' }}
                    >
                      <CIcon
                        customClassName="sidebar-brand-full"
                        icon="cil-chevron-circle-left-alt"
                        height={25}
                      />
                      Back
                    </CButton>
                    <CButton
                      color="primary"
                      onClick={handleNextTab}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '5px' }}
                    >
                      Next
                      <CIcon
                        customClassName="sidebar-brand-full"
                        icon="cil-chevron-circle-right-alt"
                        height={25}
                      />
                    </CButton>
                  </div> */}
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

// {
//   /* <div className="flex m-auto w-3/4 justify-end">
//                     <CButton
//                       color="primary"
//                       onClick={handleNextTab}
//                       style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//                     >
//                       Next
//                       <CIcon
//                         customClassName="sidebar-brand-full"
//                         icon="cil-chevron-circle-right-alt"
//                         height={25}
//                       />
//                     </CButton>
//                   </div> */
// }
