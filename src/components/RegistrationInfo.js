import React from 'react'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { CCard, CCardBody, CCardHeader, CButton, CCardFooter, CFormCheck } from '@coreui/react'

import { useForm } from 'react-hook-form'

import 'tailwindcss/tailwind.css'

const RegistrationInfo = ({ onNext }) => {
  const [isTermsChecked, setIsTermsChecked] = useState(false)

  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const handleProceed = () => {
    onNext()
  }

  const handleCheckboxChange = (e) => {
    setIsTermsChecked(e.target.checked)
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 w-full m-0 p-3">
      <div className="w-full max-w-xl border-transparent bg-gray-100 py-4 px-3">
        <CCardHeader className="text-center mb-4 border-transparent bg-gray-100">
          <h2 className="text-2xl font-bold text-gray-700">Register on AfyaLink</h2>
        </CCardHeader>
        <CCardBody>
          <p className="text-center mb-6 text-gray-600">
            Get access to a vast pool of functionalities and APIs for your applications. Enroll on
            Castle by completing the form with your information.
          </p>
          {/* --- Privacy policy --- */}
          <div className="flex flex-row align-top bg-blue-50 p-4 rounded-lg mt-6">
            <div className="flex justify-center mt-2 mr-2">
              <CFormCheck
                id="agreeToTerms"
                name="agreeToTerms"
                onClick={handleCheckboxChange}
                {...register('agreeToTerms', { required: true })}
              />
            </div>
            <p className="text-center text-sm text-gray-700">
              By proceeding, you agree to our{' '}
              <a href="#" className="text-blue-600">
                Terms and Conditions
              </a>{' '}
              and{' '}
              <a href="#" className="text-blue-600">
                Privacy Policy
              </a>
              , consenting to the collection, use, and sharing of your information as described
              therein.
            </p>
          </div>
          <div className="text-center">
            <CButton
              color="primary w-full mt-4"
              className="px-4 py-2"
              onClick={handleProceed}
              disabled={!isTermsChecked}
            >
              Proceed
            </CButton>
          </div>
        </CCardBody>
        <CCardFooter className="text-center mt-4 border-transparent bg-gray-100">
          <p className="text-gray-600">
            Already have an account?{' '}
            <span className="text-blue-600 cursor-pointer">
              <Link to="/login" className="mx-2 text-base">
                Sign In
              </Link>
            </span>
          </p>
        </CCardFooter>
      </div>
    </div>
  )
}

export default RegistrationInfo
