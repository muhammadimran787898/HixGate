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
  CFormCheck,
} from '@coreui/react'
import { toastNotification } from './ToastNotifications'
import { cardsData } from '../dummyData/dummyData'

const RequestCredentialsForm = ({ currentStep, setCurrentStep }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      applications: [
        'Client Registry',
        'Social Health Registry',
        'Health Workers Registry',
        'Health Fund Registry',
        'Transaction S',
      ],
    },
  })

  const uniqueOrganizations = useMemo(() => {
    return [...new Set(cardsData.map((card) => card.entityName))]
  }, [cardsData])

  const applicationOptions = [
    'Client Registry',
    'Social Health Registry',
    'Health Workers Registry',
    'Health Fund Registry',
    'Transaction S',
    'Clinical Decision Support',
  ]

  const handleSystemApplicationDetails = async (data) => {
    console.log(data)
    // API CALL
    toastNotification('Authorization sent successfully', 'success')
    setCurrentStep(currentStep + 1)
  }

  return (
    <CForm onSubmit={handleSubmit(handleSystemApplicationDetails)}>
      <div className="my-2 mt-2 text-left">
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/2 px-2 mb-4">
            <CFormLabel htmlFor="organization">
              Organization<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="organization"
              control={control}
              rules={{ required: 'Organization is required' }}
              render={({ field }) => (
                <CFormSelect id="organization" {...field}>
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
            <CFormLabel htmlFor="system_name">
              System name<span className="text-red-600 text-md">*</span>
            </CFormLabel>
            <Controller
              name="system_name"
              control={control}
              rules={{ required: 'System name is required' }}
              render={({ field }) => (
                <CFormInput id="system_name" {...field} placeholder="Enter system name" />
              )}
            />
            {errors.system_name && (
              <span className="text-red-500">{errors.system_name.message}</span>
            )}
          </div>
        </div>

        <div className="mb-4">
          <CFormLabel htmlFor="system_url">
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
              render={({ field }) => (
                <CFormInput id="system_url" {...field} placeholder="example.com" />
              )}
            />
          </CInputGroup>
          {errors.system_url && <span className="text-red-500">{errors.system_url.message}</span>}
        </div>

        <div className="mb-4">
          <CFormLabel htmlFor="private_key">
            Private Key<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Controller
            name="private_key"
            control={control}
            rules={{ required: 'Private key is required' }}
            render={({ field }) => (
              <CFormInput
                id="private_key"
                {...field}
                type="password"
                placeholder="Enter private key"
              />
            )}
          />
          {errors.private_key && <span className="text-red-500">{errors.private_key.message}</span>}
        </div>

        <div className="mb-4">
          <CFormLabel htmlFor="public_key">
            Public Key<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <Controller
            name="public_key"
            control={control}
            rules={{ required: 'Public key is required' }}
            render={({ field }) => (
              <CFormTextarea id="public_key" {...field} rows="5" placeholder="Enter public key" />
            )}
          />
          {errors.public_key && <span className="text-red-500">{errors.public_key.message}</span>}
        </div>

        <div className="mb-4">
          <CFormLabel>HIE Applications</CFormLabel>
          <Controller
            name="applications"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-4">
                {applicationOptions.map((app) => (
                  <CFormCheck
                    key={app}
                    id={`app-${app}`}
                    label={app}
                    checked={field.value.includes(app)}
                    className="my-1"
                    onChange={(e) => {
                      const updatedApps = e.target.checked
                        ? [...field.value, app]
                        : field.value.filter((a) => a !== app)
                      field.onChange(updatedApps)
                    }}
                  />
                ))}
              </div>
            )}
          />
        </div>
      </div>

      <CButton type="submit" color="primary" className="w-full py-2">
        Generate Credentials
      </CButton>
    </CForm>
  )
}

export default RequestCredentialsForm
