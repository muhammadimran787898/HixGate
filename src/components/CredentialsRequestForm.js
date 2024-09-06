import React, { useMemo, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import Multiselect from './Multiselect'
import axios from 'axios'
import { extractResponseError, extractUserError } from '@src/utils/ExractErrors'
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

const RequestCredentialsForm = ({ setShowRequestForm, organizations }) => {
  const [isLoadind, setIsLoading] = useState(false)
  const {
    control,
    handleSubmit,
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
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/api/method/hie_castle.hie_castle.api.doctype_apis.create_boarding_pass`,
        newBoardingPassData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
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

  const handleSystemApplicationDetails = async (data) => {
    const formattedData = {
      ...data,
      applications: data.applications.map((app) => app.value),
    }
    // console.log(formattedData)

    createBoardingPass(formattedData)
  }

  return (
    <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
      <div className="my-2 mt-2 text-left">
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="organization">
              Facility<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="organization"
              control={control}
              defaultValue="Michelle Hospital"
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
              System<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              rules={{ required: 'System is required' }}
              render={({ field }) => (
                <CFormSelect id="system_name" {...field} disabled={false}>
                  <option value="">Select a system</option>
                  <option value="Tiberbu MIS">Tiberbu HMIS</option>
                </CFormSelect>
              )}
            />
            {errors.system_name && (
              <span className="text-red-500">{errors.system_name.message}</span>
            )}
          </div>
          {/* <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_name">
              System name<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              // defaultValue="HRSsssssssssssssssss"
              rules={{ required: 'System name is required' }}
              render={({ field }) => (
                <CFormInput id="system_name" {...field} placeholder="Enter system name" />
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
              // defaultValue="Mango Flavor"
              rules={{ required: 'Gateway is required' }}
              render={({ field }) => (
                <CFormSelect id="package" {...field} disabled={false}>
                  <option value="">Select a gateway</option>
                  <option value="Kenya Digital Superhighway">
                    Kenya Digital Health Superhighway
                  </option>
                  <option value="Fintech Gateway">Fintech Gateway</option>
                  {/* <option value="Kenya Airways">Kenya Airways</option> */}
                </CFormSelect>
              )}
            />
            {errors.package && <span className="text-red-500">{errors.package.message}</span>}
          </div>
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="authorization_type">
              Authorization Type<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="authorization_type"
              control={control}
              rules={{ required: 'Authorization type is required' }}
              render={({ field }) => (
                <CFormSelect
                  id="authorization_type"
                  {...field}
                  value={field.value}
                  // disabled={true}
                >
                  <option value="">Select an authorization type</option>
                  <option value="U">UAT</option>
                  <option value="P">Prod</option>
                </CFormSelect>
              )}
            />
            {errors.authorization_type && (
              <span className="text-red-500">{errors.authorization_type.message}</span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_url">
              Base URL<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <CInputGroup>
              <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
              <Controller
                name="base_url"
                control={control}
                // defaultValue="hrs.com"
                rules={{
                  required: 'Base URL is required',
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
            {errors.system_url && <span className="text-red-500">{errors.system_url.message}</span>}
          </div>
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="system_url">
              Calback URL<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <CInputGroup>
              <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
              <Controller
                name="callback_url"
                control={control}
                // defaultValue="hrs.com"
                rules={{
                  required: 'Callback URL is required',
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
            {errors.system_url && <span className="text-red-500">{errors.system_url.message}</span>}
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
          {errors.system_url && <span className="text-red-500">{errors.system_url.message}</span>}
        </div>

        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1-2 px-2 mb-4">
            <CFormLabel htmlFor="public_key">
              Public Key<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="public_key"
              control={control}
              // defaultValue="kasjd903wjhe9823jdi09wjd9oqjwd"
              rules={{ required: 'Public key is required' }}
              render={({ field }) => (
                <CFormTextarea id="public_key" {...field} rows="8" placeholder="Enter public key" />
              )}
            />
            {errors.public_key && <span className="text-red-500">{errors.public_key.message}</span>}
          </div>
          <div className="w-full md:w-1-2 px-2 mb-4">
            <CFormLabel htmlFor="public_key">
              Signed Certificate<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="signed_certificate"
              control={control}
              // defaultValue="kasjd903wjhe9823jdi09wjd9oqjwd"
              rules={{ required: 'Signed Certificate is required' }}
              render={({ field }) => (
                <CFormTextarea
                  id="signed_certificate"
                  {...field}
                  rows="8"
                  placeholder="Enter Signed Certificate"
                />
              )}
            />
            {errors.public_key && <span className="text-red-500">{errors.public_key.message}</span>}
          </div>
        </div>

        <div className="w-full md:w-1-2 px-2 mb-4">
          <CFormLabel htmlFor="public_key">
            Public Certificate<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Controller
            name="public_key"
            control={control}
            // defaultValue="kasjd903wjhe9823jdi09wjd9oqjwd"
            rules={{ required: 'Public key is required' }}
            render={({ field }) => (
              <CFormTextarea
                id="public_key"
                {...field}
                rows="8"
                placeholder="Enter public certificate"
              />
            )}
          />
          {errors.public_key && <span className="text-red-500">{errors.public_key.message}</span>}
        </div>

        <CFormLabel htmlFor="authorization_type">
          Products<span className="text-red-600 text-md">*</span>
        </CFormLabel>
        <Multiselect
          options={applicationOptions}
          control={control}
          defaultSelectValue={defaultAppOptions}
        />
      </div>

      <CButton
        type="submit"
        color="primary"
        className="w-full py-2"
        style={{ backgroundColor: '#176BB1' }}
      >
        Submit Authorization Request
      </CButton>
    </CForm>
  )
}

export default RequestCredentialsForm
