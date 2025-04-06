import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { CSpinner } from '@coreui/react'
import { InfoIcon, AlertTriangle } from 'lucide-react'
import { extractUserError } from '@src/utils/ExractErrors'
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
  CFormText,
} from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { defaultAppOptions } from '../dummyData/dummyData'
import { getCookie } from '@src/utils/CookieUtils'
import { useGlobalData } from '@src/GlobalDataContext'
import { useCreateBoardingPass } from '@src/hooks/useBoardingPass'
import GenerateClientKeys from '@src/views/pages/boardingpass/components/GenerateClientKeys'

const RequestCredentialsForm = ({
  setShowRequestForm,
  organizations,
  systems,
  preSelectedOrg = null,
}) => {
  const [isPrivateKeyCopied, setIsPrivateKeyCopied] = useState(false)
  const { setUserBoardingPasses, userBoardingPasses, setBoardingPassCounts, boardingPassCounts } =
    useGlobalData()
  const [isSystemInstalled, setIsSystemInstalled] = useState(null)
  const { createPass: createBoardingPass, isLoading: isCreatingBoardingPass } =
    useCreateBoardingPass()
  const [hasGeneratedKeys, setHasGeneratedKeys] = useState(false)
  const [shouldClearGeneratedKeys, setShouldClearGeneratedKeys] = useState(false)
  const [generatedKeyData, setGeneratedKeyData] = useState(null)

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applications: defaultAppOptions || [],
      requestCertificates: false,
      generate_client_keys: false,
    },
  })

  useEffect(() => {
    if (preSelectedOrg) {
      setValue('organization', preSelectedOrg)
    }
  }, [preSelectedOrg])

  const handleSystemApplicationDetails = async (data) => {
    if (hasGeneratedKeys && !isPrivateKeyCopied && watchRequestCertificates === false) {
      e.preventDefault()
      toastNotification(
        "Please copy your private key before submitting. You won't be able to see it again.",
        'warning',
      )
      return
    }
    const formattedData = {
      ...data,
      system_installed: data.system_installed === 'true' ? 'Yes' : 'No',
      generate_client_keys: data.generate_client_keys ? 'Yes' : 'No',
      applications: data.applications.map((app) => app.value),
      hie_developer: getCookie('loggedInUserEmail'),
      authorization_type: data.environment_type || 'P',
      callback_url: data.callback_url || data.base_url,
    }
    console.log(formattedData)
    createNewBoardingPass(formattedData)
  }

  const createNewBoardingPass = async (newBoardingPassData) => {
    const editedNewBoardingPassData = {
      ...newBoardingPassData,
      interoperability_layer:
        newBoardingPassData.authorization_type === 'U' ? 'APISix-Sandbox' : 'APISix-Production',
      consumer_group: 'Standard',
    }
    console.log(newBoardingPassData)

    try {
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
    }
  }
  const watchSystemInstalled = watch('system_installed')

  const handleKeysGenerated = (keys) => {
    setHasGeneratedKeys(true)
    setGeneratedKeyData(keys) // Store the generated keys
    if (keys?.client_public_key) {
      setValue('public_key', keys.client_public_key)
    }
  }

  useEffect(() => {
    if (watchSystemInstalled === 'false') {
      setValue('base_url', 'baseurl.com')
      setValue('callback_url', 'callbackurl.com')
    }
  }, [watchSystemInstalled, setValue])

  const watchRequestCertificates = watch('generate_client_keys')

  useEffect(() => {
    if (watchRequestCertificates) {
      // Only clear if switching to manual key input
      setValue('public_key', '')
      setHasGeneratedKeys(false)
      setIsPrivateKeyCopied(false)
      setShouldClearGeneratedKeys(true)
      setGeneratedKeyData(null)
    } else {
      // Don't clear the public key when NOT requesting certificates
      setShouldClearGeneratedKeys(false)
    }
  }, [watchRequestCertificates])

  const isSubmitDisabled = () => {
    if (watchRequestCertificates) {
      // If using own public key, button should never be disabled
      return false
    }

    // If keys were generated but private key not copied, disable button
    if (hasGeneratedKeys && !isPrivateKeyCopied) {
      return true
    }

    return false
  }

  const validateAllUrls = (value) => {
    if (!value) return 'URL is required'
    const urlToValidate = value.startsWith('https://') ? value.slice(8) : value
    if (validator.isURL(urlToValidate) || urlToValidate.startsWith('/')) {
      return true
    }
    return 'Enter a valid domain or URL'
  }
  const validateCallbackUrl = (value) => {
    if (value) {
      const urlToValidate = value.startsWith('https://') ? value.slice(8) : value
      if (validator.isURL(urlToValidate) || urlToValidate.startsWith('/')) {
        return true
      }
      return 'Enter a valid domain or URL'
    }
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
              defaultValue="P"
              render={({ field }) => (
                <div className="form-control bg-gray-100 p-2 rounded">Production</div>
              )}
            />
          </div> */}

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
                  rules={{ validate: validateAllUrls }}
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

              {/* Validate URL field */}
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="system_url">
                  Validate URL<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <Controller
                  name="validate_url"
                  control={control}
                  rules={{ validate: validateAllUrls }}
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
            </div>

            {/* Callback URL field */}

            <div className="flex flex-wrap -mx-2">
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="callback_url">Callback URL<span className="text-red-600 text-md">*</span></CFormLabel>
                <Controller
                  name="callback_url"
                  control={control}
                  rules={{ validate: validateCallbackUrl }}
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
              <div className="w-full md:w-1/2 px-2 mb-4">
                <CFormLabel htmlFor="public_ip_address">
                  Public IP Address<span className="text-red-600 text-md">*</span>
                </CFormLabel>
                <Controller
                  name="public_ip_address"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <CInputGroup>
                        {/* <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText> */}
                        <CFormInput
                          id="public_ip_address"
                          {...field}
                          placeholder="1.1.1.1"
                          invalid={!!error}
                          required
                        />
                      </CInputGroup>
                      {error && <CFormFeedback invalid>{error.message}</CFormFeedback>}
                    </>
                  )}
                />
                <CFormText className="text-gray-600 mt-1 text-sm">
                  Note: This IP address will be used for whitelisting.
                </CFormText>
                {errors.public_ip_address && (
                  <span className="text-red-500">{errors.public_ip_address.message}</span>
                )}
              </div>
            </div>

            <div className="mb-6 border p-4 rounded-lg bg-gray-50">
              <div className="mb-4">
                <h4 className="text-lg font-medium mb-2">PKI Configuration</h4>
                <p className="text-gray-600 mb-4">
                  We need a public key to encrypt sensitive data that will be sent to your system.
                  You can either provide your own public key or let us generate a temporary key pair
                  for you.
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
                        onChange={(e) => {
                          field.onChange(e.target.checked)
                          if (e.target.checked) {
                            setShouldClearGeneratedKeys(true)
                          }
                        }}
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
                <GenerateClientKeys
                  register={register}
                  onPrivateKeyCopied={setIsPrivateKeyCopied}
                  onKeysGenerated={handleKeysGenerated}
                  shouldClear={shouldClearGeneratedKeys}
                  setValue={setValue}
                />
              )}
            </div>
          </>
        )}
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
        disabled={isSubmitDisabled() || isCreatingBoardingPass} // Add isLoading to disabled condition
      >
        {isCreatingBoardingPass ? (
          <div className="flex items-center justify-center">
            <CSpinner size="sm" className="mr-2" />
            Creating...
          </div>
        ) : hasGeneratedKeys && !isPrivateKeyCopied && !watchRequestCertificates ? (
          <div className="flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Copy Private Key to Enable Submit
          </div>
        ) : isSystemInstalled === false ? (
          'Request System Deployment'
        ) : (
          'Submit Authorization Request'
        )}
      </CButton>
    </CForm>
  )
}

export default RequestCredentialsForm
