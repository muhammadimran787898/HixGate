import React, { useEffect, useState } from 'react'
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk'
import _nav from '../../../_nav'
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
  CInputGroup,
  CInputGroupText,
  CFormCheck,
} from '@coreui/react'
import { useForm } from 'react-hook-form'
import OTPVerificationOrganization from '../../../components/OTPVerificationOrganization'
import EntityDetails from '../../../components/EntityDetails'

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
  const [activeGrp, setAcitveGrp] = useState(1)
  console.log(activeGrp)

  const handleFetchOrganizationDetails = () => {
    setAcitveGrp(3)
    console.log('Fetch data')
  }

  const handleSystemApplicationDetails = () => {
    console.log('details')
  }

  return (
    <CCol xs={12} className="m-auto">
      <CCard className="mb-4">
        <CCardBody>
          <CTabs activeItemKey={activeGrp} className="border-0">
            <CTabList variant="tabs">
              <CTab aria-controls="facility-tab-pane" itemKey={1}>
                Entity Search
              </CTab>
              <CTab aria-controls="facility-tab-pane" itemKey={2}>
                Verification
              </CTab>

              <CTab aria-controls="facility-tab-pane" itemKey={3}>
                Entity Details
              </CTab>
              <CTab aria-controls="facility-tab-pane" itemKey={4}>
                System Access
              </CTab>
              <CTab aria-controls="contact-tab-pane" itemKey={5}>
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
                      placeholder="Enter the facility Code"
                      {...register('uat_organization_name', { required: true })}
                    />
                    <CAlert color="info" className="mt-4">
                      <p>
                        Each set of production credentials will be limited to <strong>one</strong>{' '}
                        application only. You can request as many credentials as needed for as many
                        applications as you have.
                      </p>
                      {/* <p>
                        You will be required to obtain verification to view this organization's
                        information through an OTP prompt sent to the Business or System
                        Adinistrator for this organization.
                      </p>  */}
                    </CAlert>
                  </div>
                  <CButton type="submit" color="primary" className="w-full py-2">
                    Proceed
                  </CButton>
                </CForm>
              </CTabPanel>

              {/* OTP Verification */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={2}>
                <OTPVerificationOrganization />
              </CTabPanel>

              {/* Entity Details Data */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={3}>
                <EntityDetails />
              </CTabPanel>

              {/* Application Details */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={4}>
                <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
                  <div className="my-2 mt-2 text-left">
                    <div className="flex">
                      <div className="w-1/2 ">
                        <CFormLabel>
                          System name<span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CFormInput
                          placeholder=""
                          {...register('system_name', { required: true })}
                        />
                      </div>
                      <div className="w-1/2 mx-2">
                        <CFormLabel>
                          System URL<span className="text-red-600 text-md">*</span>
                        </CFormLabel>
                        <CInputGroup className="mb-3">
                          <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                          <CFormInput
                            aria-label="Sizing example input"
                            aria-describedby="inputGroup-sizing-default"
                            placeholder=""
                            {...register('system_url', { required: true })}
                          />
                        </CInputGroup>
                      </div>
                    </div>

                    <div className="mt-2">
                      <CFormLabel>
                        Private Key<span className="text-red-600 text-md">*</span>
                      </CFormLabel>
                      <CFormInput placeholder="" {...register('private_key', { required: true })} />
                    </div>
                    <div className="mt-4">
                      <CFormLabel>
                        Public Key<span className="text-red-600 text-md">*</span>
                      </CFormLabel>
                      <CFormTextarea
                        placeholder=""
                        rows="5"
                        {...register('publickey', { required: true })}
                      />
                    </div>

                    {/* <CAlert color="info" className="mt-4">
                     <p>
                        This will create a test organization. You can only have <strong>one</strong>{' '}
                        UAT organization. The credentials provided will be used for all your testing
                        needs across applications. For application-specific credentials, create a
                        production application.
                      </p> 
                    </CAlert> */}
                  </div>
                  <CButton type="submit" color="primary" className="w-full py-2">
                    Send
                  </CButton>
                </CForm>
              </CTabPanel>

              {/* Deactivate Person Details Data */}
              <CTabPanel className="py-3" aria-labelledby="contact-tab-pane" itemKey={5}>
                <CForm onSubmit={handleSubmit(accountActivationHandler)}>
                  <CFormCheck
                    type="checkbox"
                    id="Active"
                    label="Deactivate"
                    {...register('active')}
                  />
                  <CAlert color="info" className="mt-4">
                    <p>
                      Deactivating this account will cause the authentication credentials for this
                      application instance to be reset.
                    </p>
                  </CAlert>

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
