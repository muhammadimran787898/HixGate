import React from 'react'
import { useForm } from 'react-hook-form'

import { CButton, CForm, CFormLabel, CFormInput, CAlert } from '@coreui/react'

const UATAuthRequest = ({ currentStep, setCurrentStep }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const handleUATApplication = (data) => {
    // console.log(data)
    reset()
    setCurrentStep(currentStep + 1)
  }

  return (
    <CForm onSubmit={handleSubmit(handleUATApplication)}>
      <div className="my-2 mt-2 text-left">
        <div>
          <CFormLabel>
            Organization name<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <CFormInput placeholder="" {...register('uat_organization_name', { required: true })} />
        </div>
        <div className="mt-3">
          <CFormLabel>
            System URL<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <CFormInput placeholder="" {...register('system_url', { required: true })} />
        </div>
        <div className="mt-3">
          <CFormLabel>
            Callback URL<span className="text-red-600 text-md">*</span>
          </CFormLabel>
          <CFormInput placeholder="" {...register('callback_url', { required: true })} />
        </div>

        <CAlert color="info" className="mt-4">
          <p>
            This will create a test organization. The credentials provided will be used for your
            testing needs across all applications in that <strong>one</strong> organization.
          </p>
        </CAlert>
      </div>
      <CButton
        type="submit"
        color="primary"
        className="w-full py-2"
        style={{ backgroundColor: '#176BB1', border: '0px' }}
      >
        Submit Application
      </CButton>
    </CForm>
  )
}

export default UATAuthRequest
