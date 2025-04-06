import React, { useState } from 'react'
import { CCard, CCardHeader, CCardBody, CRow, CCol, CTooltip, CModal } from '@coreui/react'
import { CModalHeader, CModalBody, CModalTitle, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilBadge, cilLockLocked, cilUserFollow, cilImage, cilX, cilShieldAlt } from '@coreui/icons'

const CredentialExplanation = () => {
  const [showImageModal, setShowImageModal] = useState(false)
  return (
    <div className="mb-4">
      <CCard className="shadow-lg border-0 mb-4">
        <CCardBody className="p-0">
          <CRow className="m-0">
            {/* Basic Authentication Section */}
            <CCol xs={12} md={6} className="p-4 border-bottom">
              <div className="credential-section">
                <h3 className="text-lg font-bold text-[#176BB1] pb-2 mb-4 border-bottom border-gray-200">
                  Basic Authentication
                </h3>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-6 rounded-r">
                  With Basic Authentication, you'll use these credentials to request a token through
                  our provided API. We generate and manage the tokens for you.
                </div>

                {/* Credential 1 */}
                <div className="flex mb-8 group hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4 shadow-md z-10">
                    1
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center font-semibold text-lg mb-2">
                      <CIcon icon={cilBadge} className="text-blue-600 mr-2" size="lg" />
                      Agent ID
                    </div>
                    <div className="text-gray-600">
                      Your unique identifier in the HIE ecosystem. This serves as your API's digital
                      number within the HIE network and will be used when generating the token to
                      authenticate API calls.
                    </div>
                  </div>
                </div>

                {/* Credential 2 */}
                <div className="flex mb-8 group hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4 shadow-md z-10">
                    2
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center font-semibold text-lg mb-2">
                      <CIcon icon={cilUserFollow} className="text-[#176BB1] mr-2" size="lg" />
                      Username
                    </div>
                    <div className="text-gray-600">
                      Your account identifier used for Basic Authentication headers
                      when accessing the HIE API. This is used to request a token
                      from our API.
                    </div>
                  </div>
                </div>

                {/* Credential 3 */}
                <div className="flex mb-8 group hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4 shadow-md z-10">
                    3
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center font-semibold text-lg mb-2">
                      <CIcon icon={cilLockLocked} className="text-[#176BB1] mr-2" size="lg" />
                      Password
                    </div>
                    <div className="text-gray-600">
                      Your account's secret access key. This must be encoded with your username for
                      secure API requests to obtain a token.
                    </div>
                    {/* <div className="bg-gray-100 border-l-4 border-red-600 p-3 mt-2 text-sm rounded-r">
                      <strong>SECURITY:</strong> Regenerate immediately if you suspect it's been
                      compromised.
                    </div> */}
                  </div>
                </div>

                <div className="bg-gray-100 border-l-4 border-green-600 p-3 mt-2 text-sm rounded-r">
                  <strong>HOW IT WORKS:</strong> With Basic Authentication, you'll make an API call
                  to our provided endpoint using these credentials. Our system will generate and
                  return a token that you can then use for subsequent API calls.
                </div>
              </div>
            </CCol>


            {/* Token Authentication Section */}
            <CCol xs={12} md={6} className="p-4 border-end border-bottom">
              <div className="credential-section">
                <h3 className="text-lg font-bold text-[#176BB1] pb-2 mb-4 border-bottom border-gray-200">
                  Token Authentication
                </h3>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-6 rounded-r">
                  Token Authentication allows you to generate your own JWT tokens for your
                  applications. You control the token creation process and can implement custom
                  token management within your systems.
                </div>

                {/* Credential 4 */}
                <div className="flex mb-8 group hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4 shadow-md z-10">
                    4
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center font-semibold text-lg mb-2">
                      <CIcon icon={cilBadge} className="text-[#176BB1] mr-2" size="lg" />
                      Consumer Key
                    </div>
                    <div className="text-gray-600">
                      This is your application's public identifier in the HIE ecosystem. It is key
                      to generating your own JWT token for authenticating API calls.
                    </div>
                  </div>
                </div>

                {/* Credential 5 */}
                <div className="flex mb-8 group hover:translate-y-[-4px] transition-transform duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4 shadow-md z-10">
                    5
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center font-semibold text-lg mb-2">
                      <CIcon icon={cilShieldAlt} className="text-blue-600 mr-2" size="lg" />
                      Secret
                    </div>
                    <div className="text-gray-600">
                      Your private authentication key that works like a password for your
                      application. This is used along with the Agent ID and Consumer Key to generate
                      JWT tokens that will authenticate your API calls.
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 border-l-4 border-green-600 p-3 mt-2 text-sm rounded-r">
                  <strong>HOW IT WORKS:</strong> With Token Authentication, you can implement your
                  own token generation logic using these credentials to create JWT tokens for your
                  API calls. This gives you more control over authentication within your
                  application.
                </div>
              </div>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default CredentialExplanation
