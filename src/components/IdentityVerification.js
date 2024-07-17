import React, { useState } from 'react'
import CIcon from '@coreui/icons-react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CForm,
  CFormLabel,
  CFormInput,
  CRow,
  CCol,
  CFormText,
  CCardFooter,
  CFormCheck,
} from '@coreui/react'
import 'tailwindcss/tailwind.css'
import { cifKe } from '@coreui/icons'

const IdentityVerification = ({ onNext }) => {
  const [selectedOption, setSelectedOption] = useState('')

  const handleOptionChange = (value) => {
    setSelectedOption(value)
  }
  const handleProceed = () => {
    onNext()
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <CCard className="w-full max-w-lg p-6 shadow-lg rounded-lg">
        <CCardHeader className="text-center mb-4">
          <h2 className="text-2xl font-bold">Register to create an account with Castle</h2>
          <p className="text-gray-600">Enter your details below to be verified</p>
        </CCardHeader>
        <CCardBody>
          <CForm>
            <div className="my-2 text-left">
              <CFormLabel className="block text-gray-700 mb-2 text-left">Select ID Type</CFormLabel>
              <CRow>
                <CCol>
                  <div
                    className={`p-2 rounded-md ${
                      selectedOption === 'kenyan'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-2`}
                  >
                    <CFormCheck
                      type="radio"
                      id="kenyanCitizen"
                      name="citizenshipOption"
                      value="kenyan"
                      label="Kenyan Citizen"
                      checked={selectedOption === 'kenyan'}
                      onChange={() => handleOptionChange('kenyan')}
                    />
                  </div>
                </CCol>
                <CCol>
                  <div
                    className={`p-2 rounded-md m-auto ${
                      selectedOption === 'foreign'
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-white border-gray-300'
                    } border-2`}
                  >
                    <CFormCheck
                      type="radio"
                      id="foreignResident"
                      name="citizenshipOption"
                      value="foreign"
                      label="Foreign Resident"
                      checked={selectedOption === 'foreign'}
                      onChange={() => handleOptionChange('foreign')}
                    />
                  </div>
                </CCol>
              </CRow>
            </div>
            <div className="my-2 text-left">
              <CFormLabel>ID Number</CFormLabel>
              <CFormInput placeholder="Enter your ID number" />
            </div>
            <div className="my-2 text-left">
              <CFormLabel>Phone Number</CFormLabel>
              <div className="flex items-center">
                <span className="inline-flex items-center px-3 py-2 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  <CIcon icon={cifKe} alt="KE" className="mr-2" height={20} />
                  +254
                </span>
                <CFormInput
                  type="text"
                  className="rounded-l-none rounded-r-md border border-gray-300"
                  placeholder="712345678"
                />
              </div>
              <CFormText className="mt-2">
                A verification code will be sent to the provided phone number for authentication
              </CFormText>
            </div>
            <CButton color="primary" className="w-full py-2 mt-4" onClick={handleProceed}>
              Proceed
            </CButton>
          </CForm>
        </CCardBody>
        <CCardFooter className="text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="#" className="text-blue-600">
              Sign In
            </a>
          </p>
        </CCardFooter>
      </CCard>
    </div>
  )
}

export default IdentityVerification
