import React from 'react'
import { CAlert, CButton, CForm, CFormInput, CFormLabel } from '@coreui/react'
import { useForm } from 'react-hook-form'

const OrganizationEntitySearch = ({ nextStep }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    trigger,
    getValues,
  } = useForm()

  const handleFetchOrganizationDetails = () => {
    nextStep()
    // console.log('Fetch data')
  }

  return (
    <div className="py-3" aria-labelledby="facility-tab-pane">
      <CForm onSubmit={handleSubmit(handleFetchOrganizationDetails)}>
        <div className="my-2 mt-2 text-left">
          <CFormLabel className='font-bold'>Facility Code</CFormLabel>
          <CFormInput
            placeholder="Enter the Facility Code"
            {...register('uat_organization_name', { required: true })}
          />
          <CAlert color="info" className="mt-4">
            <p>
              Each set of production credentials will be limited to <strong>one</strong> application
              only. You can request as many credentials as needed for as many applications as you
              have.
            </p>
          </CAlert>
        </div>
        {/* <CButton type="submit" color="primary" className="w-full py-2">
          Proceed
        </CButton> */}
      </CForm>
    </div>
  )
}

export default OrganizationEntitySearch
