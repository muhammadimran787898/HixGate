import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CForm, CFormLabel, CFormInput, CSpinner, CAlert, CButton } from '@coreui/react'
import { toastNotification } from '../utils/ToastNotifications'
import { extractUserError } from '../utils/ExractErrors'
import { useAtom } from 'jotai'
import { facilityAtoms } from '@src/state/atoms/index'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import { useOrganization } from '@src/hooks/useOrganization'

const OrganizationEntitySearch = ({ currentStep, setCurrentStep, setOTPRecord }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' })

  const { facilityCodeAtom } = facilityAtoms

  const [, setFacilityCode] = useAtom(facilityCodeAtom)
  // const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  const { sendOtp, isLoading, error } = useOrganization()

  const onSubmit = async (data) => {
    // setIsLoading(true)
    setApiError(null)

    try {
      const response = await sendOtp(data.facilityCode)
      // console.log(response)
      if (response.message && response.message.otp_record) {
        // console.log(response)
        setOTPRecord(response.message.otp_record)
        setFacilityCode(data.facilityCode)
        toastNotification('OTP sent to Facility Owner/Admin', 'success')
        setCurrentStep(currentStep + 1)
      }
      if (response.message && response.message.status === 'error') {
        toastNotification(response.message.description, 'error')
        setApiError(response.message.description)
      }
    } catch (error) {
      console.log(error)
      const errorMessage = extractUserError(error)
      setApiError(errorMessage)
      toastNotification(errorMessage, 'error')
    } finally {
      // setIsLoading(false)
    }
  }

  return (
    <div className="py-3" aria-labelledby="facility-tab-pane">
      <CForm onSubmit={handleSubmit(onSubmit)}>
        <div className="my-2 mt-2 text-left">
          <CFormLabel className="font-bold">Facility Registration Number</CFormLabel>
          <CFormInput
            placeholder="Enter the Facility Registration Number"
            {...register('facilityCode', { required: 'Registration number is required' })}
          />
          {errors.facilityCode && (
            <p className="text-red-500 text-sm mt-1 italic">{errors.facilityCode.message}</p>
          )}

          <CAlert color="info" className="mt-4">
            <p>
              This is the unique Registration Number or Master Facility List (MFL) code for the
              facility you are onboarding. <br />
              If successful, a One Time Pin (OTP) verification message will be sent to the facility
              administrator. Kindly contact them to receive the OTP.
            </p>
          </CAlert>
        </div>
        {apiError ? (
          <div
            className="w-full bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg shadow-sm relative my-4"
            role="alert"
          >
            <div className="flex items-start">
              <CIcon icon={cilWarning} className="w-5 h-5 mr-3 mt-1 text-red-600 flex-shrink-0" />

              <div className="w-full">
                <h3 className="font-medium text-red-800 mb-2">Facility Not Found</h3>
                <p className="text-red-700 mb-2">
                  We couldn't locate the facility with the code you entered in our records. If you
                  would like to add your facility to our records, please follow the link below.
                </p>

                <a
                  href="https://forms.gle/UQnxYavT2a3dWcRW7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-700 hover:text-red-800 underline font-medium inline-flex items-center"
                >
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    ></path>
                  </svg>
                  Add Facility
                </a>
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex justify-end mt-4">
          <CButton
            className="w-full py-3 px-4 bg-[#176BB1] hover:bg-[#2d93e6] text-white font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            type="submit"
            color="primary"
            disabled={!isValid || isLoading}
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            {isLoading ? (
              <>
                <CSpinner size="sm" variant="grow" style={{ width: '1.5rem', height: '1.5rem' }} />
              </>
            ) : (
              'Next'
            )}
          </CButton>
        </div>
      </CForm>
    </div>
  )
}

export default OrganizationEntitySearch
