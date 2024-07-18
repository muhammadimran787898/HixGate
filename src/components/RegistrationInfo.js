import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CCard, CCardBody, CCardHeader, CButton, CCardFooter } from '@coreui/react'

import 'tailwindcss/tailwind.css'

const RegistrationInfo = ({ onNext }) => {
  const navigate = useNavigate()
  const handleProceed = () => {
    onNext()
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <CCard className="w-full max-w-lg p-6 shadow-lg rounded-lg">
        <CCardHeader className="text-center mb-4">
          <h2 className="text-2xl font-bold">Register on the Castle Developer Portal</h2>
        </CCardHeader>
        <CCardBody>
          <p className="text-center mb-6">
            Get access to a vast pool of functionalities and APIs for your applications. Enroll on
            Castle by completing the form with your information.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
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
            <CButton color="primary" className="px-4 py-2" onClick={handleProceed}>
              Proceed
            </CButton>
          </div>
          <CCardFooter className="text-center mt-4">
            <p className="text-gray-600">
              Already have an account?{' '}
              <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/login')}>
                Sign In
              </span>
            </p>
          </CCardFooter>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default RegistrationInfo
