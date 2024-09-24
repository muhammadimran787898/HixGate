import React, { useMemo, useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import Multiselect from './Multiselect'
import { InfoIcon } from 'lucide-react'
import axios from 'axios'
import { extractResponseError, extractUserError } from '@src/utils/ExractErrors'
import validator from 'validator'
import {
  CForm,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormTextarea,
  CButton,
  CFormSelect,
  CFormCheck,
} from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { applicationOptions, cardsData } from '../dummyData/dummyData'
import { defaultAppOptions } from '../dummyData/dummyData'
import { getCookie } from './Cookies'
const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const RequestCredentialsForm = ({ setShowRequestForm, organizations, systems }) => {
  const [isLoadind, setIsLoading] = useState(false)
  const [isSystemInstalled, setIsSystemInstalled] = useState(null)
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applications: defaultAppOptions || [],
    },
  })

  const createBoardingPass = async (newBoardingPassData) => {
    try {
      setIsLoading(true)
      const response = await axios.post(
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/method/hie_castle.hie_castle.api.doctype_apis.create_boarding_pass`,
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-create-boarding-pass`,
        newBoardingPassData,
        {
          headers: {
            // Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            Authorization: `Basic ${encodedCredentials}`,
          },
        },
      )
      // console.log(response.data.message.slice(-1)[0])
      const newBoardingPass = response.data.message.slice(-1)[0]
      toastNotification(
        `You have successfully created Boarding Pass #${newBoardingPass.pass_id.toUpperCase()}`,
        'success',
      )
      setShowRequestForm(false)
    } catch (error) {
      console.error('Failed to create boarding passes:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setIsLoading(false)
    }
  }
  const watchSystemInstalled = watch('system_installed')

  useEffect(() => {
    if (watchSystemInstalled === 'false') {
      setValue('base_url', 'example.com')
      setValue('callback_url', 'example.com')
      setValue('validate_url', 'example.com')
      setValue('public_key', 'PUBLIC KEY')
      setValue('private_key', 'PUBLIC CERTIFICATE')
    }
  }, [watchSystemInstalled, setValue])

  const handleSystemApplicationDetails = async (data) => {
    // if (isSystemInstalled === false) {
    //   // console.log('User will be contacted for system deployment')
    //   // Add logic to handle the case when the system is not installed
    // } else {
    //   console.log('Form submitted:', data)
    //   // Add logic to handle the form submission when the system is installed
    // }
    const formattedData = {
      ...data,
      system_installed: data.system_installed === 'true' ? 'Yes' : 'No',
      authorization_type: 'P',
      applications: data.applications.map((app) => app.value),
      hie_developer: getCookie('loggedInUserEmail'),
    }
    // console.log(formattedData)

    createBoardingPass(formattedData)
  }


  return (
    <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
      <div className="my-2 mt-2 text-left">
        <div className="flex flex-wrap -mx-2">
          {/* Organization field */}
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="organization">
              Facility<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="organization"
              control={control}
              defaultValue=""
              rules={{ required: 'Organization is required' }}
              render={({ field }) => (
                <CFormSelect id="organization" {...field}>
                  <option value="">Select an organization</option>
                  {organizations?.map((org, index) => (
                    <option key={index} value={org}>
                      {org}
                    </option>
                  ))}
                </CFormSelect>
              )}
            />
            {errors.organization && (
              <span className="text-red-500">{errors.organization.message}</span>
            )}
          </div>

          {/* System Dropdown field */}
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_name">
              System<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              defaultValue=""
              rules={{ required: 'System is required' }}
              render={({ field }) => (
                <CFormSelect id="system_name" {...field}>
                  <option value="">Select a system</option>
                  {systems?.map((system, index) => (
                    <option key={index} value={system.system_name}>
                      {system.system_name}
                    </option>
                  ))}
                </CFormSelect>
              )}
            />
            {errors.system_name && (
              <span className="text-red-500">{errors.system_name.message}</span>
            )}
          </div>

          {/* System field */}
          {/* <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_name">
              System<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              rules={{ required: 'System is required' }}
              render={({ field }) => (
                <CFormSelect id="system_name" {...field}>
                  <option value="">Select a system</option>
                  <option value="Tiberbu HMIS">Tiberbu HMIS</option>
                </CFormSelect>
              )}
            />
            {errors.system_name && (
              <span className="text-red-500">{errors.system_name.message}</span>
            )}
          </div> */}
        </div>

        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="package">
              Gateway<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="package"
              control={control}
              rules={{ required: 'Gateway is required' }}
              render={({ field }) => (
                <CFormSelect id="package" {...field}>
                  <option value="">Select a gateway</option>
                  <option value="Kenya Digital Health Superhighway">
                    Kenya Digital Health Superhighway
                  </option>
                  <option value="Fintech Gateway">Fintech Gateway</option>
                </CFormSelect>
              )}
            />
            {errors.package && <span className="text-red-500">{errors.package.message}</span>}
          </div>

          {/* System Installation Check */}
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_installed">
              Do you have this system installed?
              <span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_installed"
              control={control}
              rules={{ required: 'This information is required' }}
              render={({ field }) => (
                <CFormSelect
                  id="system_installed"
                  {...field}
                  onChange={(e) => {
                    field.onChange(e)
                    setIsSystemInstalled(e.target.value === 'true')
                  }}
                >
                  <option value="">Select an option</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </CFormSelect>
              )}
            />
            {errors.system_installed && (
              <span className="text-red-500">{errors.system_installed.message}</span>
            )}
          </div>
        </div>

        {isSystemInstalled === true && (
          <>
            <div className="flex flex-wrap -mx-2">
              {/* Base URL field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="base_url">
                  Base URL<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CInputGroup>
                  <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                  <Controller
                    name="base_url"
                    control={control}
                    rules={{
                      required: 'Base URL is required',
                      pattern: {
                        value: /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: 'Enter a valid URL',
                      },
                    }}
                    render={({ field }) => (
                      <CFormInput id="base_url" {...field} placeholder="example.com" />
                    )}
                  />
                </CInputGroup>
                {errors.base_url && <span className="text-red-500">{errors.base_url.message}</span>}
              </div>

              {/* Callback URL field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="callback_url">
                  Callback URL<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <CInputGroup>
                  <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                  <Controller
                    name="callback_url"
                    control={control}
                    rules={{
                      required: 'Callback URL is required',
                      pattern: {
                        value: /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: 'Enter a valid URL',
                      },
                    }}
                    render={({ field }) => (
                      <CFormInput id="callback_url" {...field} placeholder="example.com" />
                    )}
                  />
                </CInputGroup>
                {errors.callback_url && (
                  <span className="text-red-500">{errors.callback_url.message}</span>
                )}
              </div>
            </div>
            <div className="mb-4">
              <CFormLabel htmlFor="system_url">Validate URL</CFormLabel>
              <CInputGroup>
                <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                <Controller
                  name="validate_url"
                  control={control}
                  rules={{
                    required: false,
                    pattern: {
                      value: /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: 'Enter a valid URL',
                    },
                  }}
                  render={({ field }) => (
                    <CFormInput id="system_url" {...field} placeholder="example.com" />
                  )}
                />
              </CInputGroup>
              {errors.system_url && (
                <span className="text-red-500">{errors.system_url.message}</span>
              )}
            </div>

            <div className="flex flex-wrap -mx-2">
              {/* Public Key field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="public_key">
                  Public Key<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <Controller
                  name="public_key"
                  control={control}
                  rules={{ required: 'Public key is required' }}
                  render={({ field }) => (
                    <CFormTextarea
                      id="public_key"
                      {...field}
                      rows="8"
                      placeholder="Enter public key"
                    />
                  )}
                />
                {errors.public_key && (
                  <span className="text-red-500">{errors.public_key.message}</span>
                )}
              </div>

              {/* Signed Certificate field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="signed_certificate">
                  Signed Certificate<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <Controller
                  name="private_key"
                  control={control}
                  rules={{ required: 'Signed Certificate is required' }}
                  render={({ field }) => (
                    <CFormTextarea
                      id="private_key"
                      {...field}
                      rows="8"
                      placeholder="Enter Signed Certificate"
                    />
                  )}
                />
                {errors.private_key && (
                  <span className="text-red-500">{errors.signed_certificate.message}</span>
                )}
              </div>
            </div>
          </>
        )}

        {/* Products field */}
        {/* <div className="w-full px-2 mb-4">
          <CFormLabel htmlFor="products">
            Products<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Multiselect
            options={applicationOptions}
            control={control}
            defaultSelectValue={defaultAppOptions}
          />
        </div> */}
      </div>

      {isSystemInstalled === false && (
        <div className="my-3 p-1 bg-blue-50 border border-blue-200 rounded-md shadow-sm">
          <div className="flex items-center space-x-3">
            <InfoIcon className="w-6 h-6 text-blue-500" />
            <p className="text-[#176BB1] mt-2">
              You will be contacted to facilitate deployment of the selected HMIS system in order to
              obtain credentials.
            </p>
          </div>
        </div>
      )}

      <CButton
        type="submit"
        color="primary"
        className="w-full py-2"
        style={{ backgroundColor: '#176BB1' }}
      >
        {isSystemInstalled === false ? 'Request System Deployment' : 'Submit Authorization Request'}
      </CButton>
    </CForm>
  )
}

export default RequestCredentialsForm

// frappehelpdesk
// install locally
// create doctype called HDticket
// get all documents linked to this user
// hd ticket
