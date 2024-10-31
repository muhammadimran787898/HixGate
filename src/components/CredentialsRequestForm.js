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
  CFormFeedback,
  CFormCheck,
  CAlert,
} from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { applicationOptions, cardsData } from '../dummyData/dummyData'
import { defaultAppOptions } from '../dummyData/dummyData'
import { getCookie } from './Cookies'
import { generateJWT } from '@src/utils/JWTGenerator'
import { useGlobalData } from '@src/GlobalDataContext'
import { ENDPOINTS } from '@src/api/apiConfig'
import { useCreateBoardingPass } from '@src/hooks/useBoardingPass'
const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const RequestCredentialsForm = ({ setShowRequestForm, organizations, systems }) => {
  const { setUserBoardingPasses, userBoardingPasses, setBoardingPassCounts, boardingPassCounts } =
    useGlobalData()
  const [isLoading, setIsLoading] = useState(false)
  const [isSystemInstalled, setIsSystemInstalled] = useState(null)
  const createBoardingPass = useCreateBoardingPass()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applications: defaultAppOptions || [],
      requestCertificates: false,
      generate_client_keys: false,
    },
  })

  const createNewBoardingPass = async (newBoardingPassData) => {
    const editedNewBoardingPassData = {
      ...newBoardingPassData,
      interoperability_layer:
        newBoardingPassData.authorization_type === 'U' ? 'APISix-Sandbox' : 'APISix-Production',
      consumer_group: 'Standard',
    }

    try {
      setIsLoading(true)
      const response = await createBoardingPass(editedNewBoardingPassData)

      // Add null check to safely access response data
      if (response && response.data && response.data.message) {
        const newBoardingPass = response.data.message.slice(-1)[0]
        setUserBoardingPasses([...userBoardingPasses, newBoardingPass])
        setBoardingPassCounts((prev) => prev + 1)
        toastNotification(
          `You have successfully created Boarding Pass #${newBoardingPass.pass_id.toUpperCase()}`,
          'success',
        )
        setShowRequestForm(false)
      } else {
        throw new Error('Invalid response format')
      }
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
      // setValue('public_key', 'PUBLIC KEY')
      // setValue('private_key', 'SIGNED CERTIFICATE')
    }
  }, [watchSystemInstalled, setValue])

  const watchRequestCertificates = watch('generate_client_keys')

  React.useEffect(() => {
    if (watchRequestCertificates) {
      // setValue('public_key', 'PUBLIC KEY')
      // setValue('private_key', 'SIGNED CERTIFICATE')
    }
  }, [watchRequestCertificates, setValue])

  const handleSystemApplicationDetails = async (data) => {
    const formattedData = {
      ...data,
      system_installed: data.system_installed === 'true' ? 'Yes' : 'No',
      generate_client_keys: data.generate_client_keys ? 'Yes' : 'No',
      applications: data.applications.map((app) => app.value),
      hie_developer: getCookie('loggedInUserEmail'),
      authorization_type: data.environment_type || 'P',
    }
    createNewBoardingPass(formattedData)
  }

  const validateUrl = (value) => {
    if (!value) return 'URL is required'
    const urlToValidate = value.startsWith('https://') ? value.slice(8) : value
    if (validator.isURL(urlToValidate) || urlToValidate.startsWith('/')) {
      return true
    }
    return 'Enter a valid domain or URL'
  }
  return (
    <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
      <div className="my-2 mt-2 text-left">
        <div className="flex flex-wrap -mx-2">
          {/* <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="environment_type">
              Environment Type<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="environment_type"
              control={control}
              defaultValue=""
              rules={{ required: 'Environment type is required' }}
              render={({ field }) => (
                <CFormSelect id="environment_type" {...field}>
                  <option value="">Select environment type</option>
                  <option value="U">UAT</option>
                  <option value="P">PROD</option>
                </CFormSelect>
              )}
            />
            {errors.environment_type && (
              <span className="text-red-500">{errors.environment_type.message}</span>
            )}
          </div> */}
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="environment_type">
              Environment Type<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="environment_type"
              control={control}
              defaultValue="P"
              render={({ field }) => (
                <div className="form-control bg-gray-100 p-2 rounded">Production</div>
              )}
            />
          </div>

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
        </div>

        <div className="flex flex-wrap -mx-2">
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
                <Controller
                  name="base_url"
                  control={control}
                  rules={{ validate: validateUrl }}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <CInputGroup>
                        <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                        <CFormInput
                          id="base_url"
                          {...field}
                          placeholder="example.com or /path"
                          invalid={!!error}
                        />
                      </CInputGroup>
                      {error && <CFormFeedback invalid>{error.message}</CFormFeedback>}
                    </>
                  )}
                />
              </div>

              {/* Callback URL field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="callback_url">
                  Callback URL<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <Controller
                  name="callback_url"
                  control={control}
                  rules={{ validate: validateUrl }}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <CInputGroup>
                        <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                        <CFormInput
                          id="callback_url"
                          {...field}
                          placeholder="example.com or /path"
                          invalid={!!error}
                        />
                      </CInputGroup>
                      {error && <CFormFeedback invalid>{error.message}</CFormFeedback>}
                    </>
                  )}
                />
                {errors.callback_url && (
                  <span className="text-red-500">{errors.callback_url.message}</span>
                )}
              </div>
            </div>
            <div className="mb-4">
              <CFormLabel htmlFor="system_url">Validate URL</CFormLabel>
              <Controller
                name="validate_url"
                control={control}
                rules={{ validate: validateUrl }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <CInputGroup>
                      <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
                      <CFormInput
                        id="validate_url"
                        {...field}
                        placeholder="example.com or /path"
                        invalid={!!error}
                      />
                    </CInputGroup>
                    {error && <CFormFeedback invalid>{error.message}</CFormFeedback>}
                  </>
                )}
              />
              {errors.system_url && (
                <span className="text-red-500">{errors.system_url.message}</span>
              )}
            </div>

            {/* <div className="mb-4">
              <Controller
                name="generate_client_keys"
                control={control}
                render={({ field }) => (
                  <CFormCheck
                    id="generate_client_keys"
                    label="I have my own Public Key"
                    {...field}
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                )}
              />
            </div>

            {watchRequestCertificates && (
              <CAlert color="info">
                By selecting this option, you authorize us to securely generate and provide you with
                the following cryptographic credentials which will be used for secure communication
                and data exchange.
                <ul className="list-disc pl-5 mt-2">
                  <li>Public Key</li>
                  <li>Private Key</li>
                </ul>
              </CAlert>
            )}

            {!watchRequestCertificates && (
              <div className="flex flex-wrap -mx-2">
                <div className="w-full md:w-1/2 px-2 mb-4">
                  <CFormLabel htmlFor="public_key">
                    Public Key<span className="text-red-600 text-md">*</span>
                  </CFormLabel>
                  <Controller
                    name="public_key"
                    control={control}
                    rules={{ required: 'Public key is required' }}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <CFormTextarea
                          id="public_key"
                          {...field}
                          rows="8"
                          placeholder="Enter public key"
                        />
                        {error && <span className="text-red-500">{error.message}</span>}
                      </>
                    )}
                  />
                </div>

                <div className="w-full md:w-1/2 px-2 mb-4">
                  <CFormLabel htmlFor="private_key">
                    Signed Certificate<span className="text-red-600 text-md">*</span>
                  </CFormLabel>
                  <Controller
                    name="private_key"
                    control={control}
                    rules={{ required: 'Signed Certificate is required' }}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <CFormTextarea
                          id="private_key"
                          {...field}
                          rows="8"
                          placeholder="Enter Signed Certificate"
                        />
                        {error && <span className="text-red-500">{error.message}</span>}
                      </>
                    )}
                  />
                </div>
              </div>
            )} */}
            <div className="mb-6 border p-4 rounded-lg bg-gray-50">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">Public Key Configuration</h4>
                <p className="text-gray-600 mb-4">
                  We need a public key to encrypt sensitive data that will be sent to your system.
                  You can either provide your own public key or let us generate a key pair for you.
                </p>

                <Controller
                  name="generate_client_keys"
                  control={control}
                  render={({ field }) => (
                    <>
                      <CFormCheck
                        id="generate_client_keys"
                        label="I have my own public key to provide"
                        {...field}
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                      />
                    </>
                  )}
                />
              </div>

              {watchRequestCertificates ? (
                <div className="w-full px-2 mb-4">
                  <CFormLabel htmlFor="public_key">
                    Your Public Key<span className="text-red-600 text-md">*</span>
                  </CFormLabel>
                  <Controller
                    name="public_key"
                    control={control}
                    rules={{ required: 'Public key is required' }}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <CFormTextarea
                          id="public_key"
                          {...field}
                          rows="8"
                          placeholder="Paste your public key here (PEM format)"
                          className="font-mono text-sm"
                        />
                        {error && <span className="text-red-500">{error.message}</span>}
                      </>
                    )}
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Please provide your public key in PEM format. This key will be used to encrypt
                    data sent to your system.
                  </p>
                </div>
              ) : (
                <CAlert color="info" className="mt-3">
                  <div className="flex items-start">
                    <InfoIcon className="mr-2 mt-1 h-5 w-5 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-2">We'll generate secure keys for you</p>
                      <p className="text-sm">
                        Since you don't have your own public key, we'll generate a secure key pair
                        for you:
                      </p>
                      <ul className="list-disc pl-5 mt-2 text-sm">
                        <li>A public key that we'll use to encrypt data sent to you</li>
                        <li>
                          A private key that you'll use to decrypt the data (keep this secure!)
                        </li>
                      </ul>
                      <p className="text-sm mt-2">
                        These credentials will be provided to you securely after approval.
                      </p>
                    </div>
                  </div>
                </CAlert>
              )}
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
