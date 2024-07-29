import React, { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import {
  CForm,
  CFormLabel,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CFormTextarea,
  CButton,
  CFormSelect,
} from '@coreui/react'
import { toastNotification } from './ToastNotifications'
import { cardsData } from '../dummyData/dummyData'
const RequestCredentialsForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm()

  // Extract unique organizations from cardsData
  const uniqueOrganizations = useMemo(() => {
    return [...new Set(cardsData.map((card) => card.entityName))]
  }, [cardsData])

  const handleSystemApplicationDetails = async (data) => {
    try {
      // Here you would normally make a POST request to your API
      // For this example, we'll simulate an API response
      const response = await new Promise((resolve) =>
        setTimeout(
          () =>
            resolve({
              status: 200,
              data: {
                apiKey: 'generated_api_key_123',
                apiSecret: 'generated_api_secret_456',
              },
            }),
          1000,
        ),
      )

      console.log('API Response:', response)

      if (response.status === 200) {
        toastNotification('Credentials generated successfully!', 'success')
      } else {
        toastNotification('Failed to generate credentials', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      toastNotification('An error occurred', 'error')
    }
  }

  return (
    <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
      <div className="my-2 mt-2 text-left">
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel>
              Organization<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="organization"
              control={control}
              rules={{ required: 'Organization is required' }}
              render={({ field }) => (
                <CFormSelect {...field}>
                  <option value="">Select an organization</option>
                  {uniqueOrganizations.map((org, index) => (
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
            <CFormLabel>
              System name<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              rules={{ required: 'System name is required' }}
              render={({ field }) => <CFormInput {...field} placeholder="Enter system name" />}
            />
            {errors.system_name && (
              <span className="text-red-500">{errors.system_name.message}</span>
            )}
          </div>
        </div>

        <div className="mb-4">
          <CFormLabel>
            System URL<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <CInputGroup>
            <CInputGroupText id="inputGroup-sizing-sm">https://</CInputGroupText>
            <Controller
              name="system_url"
              control={control}
              rules={{
                required: 'System URL is required',
                pattern: {
                  value: /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Enter a valid URL',
                },
              }}
              render={({ field }) => <CFormInput {...field} placeholder="example.com" />}
            />
          </CInputGroup>
          {errors.system_url && <span className="text-red-500">{errors.system_url.message}</span>}
        </div>

        <div className="mb-4">
          <CFormLabel>
            Private Key<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Controller
            name="private_key"
            control={control}
            rules={{ required: 'Private key is required' }}
            render={({ field }) => (
              <CFormInput {...field} type="password" placeholder="Enter private key" />
            )}
          />
          {errors.private_key && <span className="text-red-500">{errors.private_key.message}</span>}
        </div>

        <div className="mb-4">
          <CFormLabel>
            Public Key<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Controller
            name="public_key"
            control={control}
            rules={{ required: 'Public key is required' }}
            render={({ field }) => (
              <CFormTextarea {...field} rows="5" placeholder="Enter public key" />
            )}
          />
          {errors.public_key && <span className="text-red-500">{errors.public_key.message}</span>}
        </div>
      </div>

      <CButton type="submit" color="primary" className="w-full py-2">
        Generate Credentials
      </CButton>
    </CForm>
  )
}

export default RequestCredentialsForm
