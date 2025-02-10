import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'
import S3FileDownloader from '../../../components/S3FileDownloader'

import { useNavigate } from 'react-router-dom'
import {
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CContainer,
  CRow,
  CCol,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibKeycdn,
  cilNotes,
  cilLockLocked,
  cilCheckCircle,
  cilUser,
  cilLaptop,
  cilSettings,
  cilLockLocked as cilLockLockedAlt,
  cilArrowRight,
  cilBadge,
  cilWarning,
  cilBook,
} from '@coreui/icons'

import SwaggerUI from 'swagger-ui-react'
import { ENDPOINTS } from '@src/api/apiConfig'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'
const Docs = () => {
  const [activeKey, setActiveKey] = useState(4)
  const navigate = useNavigate()
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()
  console.log(settings)

  const iconList = [
    cilUser,
    cilLaptop,
    cilSettings,
    cilLockLockedAlt,
    cilArrowRight,
    cilBadge,
    cilWarning,
    cilCheckCircle,
    cilBook,
  ]

  const [isHovered, setIsHovered] = useState(false)

  const buttonStyles = {
    backgroundColor: '#176BB1',
    borderColor: '#176BB1',
    color: 'white',
  }

  const buttonStylesHover = {
    backgroundColor: '#125d9e',
    borderColor: '#125d9e',
  }

  const renderSteps = (steps) => (
    <ul className="mt-3 list-unstyled">
      {steps.map((step, index) => (
        <li key={index} className="mb-3 d-flex align-items-start">
          <CIcon
            icon={iconList[index % iconList.length]}
            className="me-2 mt-1"
            style={{ color: '#176BB1', flexShrink: 0 }}
          />
          <span>{step}</span>
        </li>
      ))}
    </ul>
  )

  const renderStepsNotes = (steps) => (
    <ul className="mt-3 list-unstyled">
      {steps.map((step, index) => (
        <li key={index} className="mb-3 d-flex align-items-start">
          {step}
        </li>
      ))}
    </ul>
  )

  return (
    <CContainer className="mt-1 mb-5">
      <div className="flex items-between mb-5">
        <h1 className="mb-2 text-[#176BB1]">Developer Portal Guide</h1>
      </div>
      <CCard>
        <CCardBody>
          <CNav variant="tabs" role="tablist">
            {/* <CNavItem>
              <CNavLink
                active={activeKey === 1}
                onClick={() => setActiveKey(1)}
                style={{ color: activeKey === 1 ? '#176BB1' : 'black' }}
              >
                <CIcon icon={cilNotes} className="me-2 " />
                Test Boarding Pass
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeKey === 2}
                onClick={() => setActiveKey(2)}
                style={{ color: activeKey === 2 ? '#176BB1' : 'black' }}
              >
                <CIcon icon={cibKeycdn} className="me-2" />
                Production Boarding Pass
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeKey === 3}
                onClick={() => setActiveKey(3)}
                style={{ color: activeKey === 3 ? '#176BB1' : 'black' }}
              >
                <CIcon icon={cilLockLocked} className="me-2" />
                Obtain Tokens
              </CNavLink>
            </CNavItem> */}
            <CNavItem>
              <CNavLink
                active={activeKey === 4}
                onClick={() => setActiveKey(4)}
                style={{ color: activeKey === 4 ? '#176BB1' : 'black' }}
              >
                <CIcon icon={cilBook} className="me-2" />
                API Docs
              </CNavLink>
            </CNavItem>
          </CNav>
          <CTabContent>
            {/* <CTabPane role="tabpanel" aria-labelledby="test-tab" visible={activeKey === 1}>
              <h2 className="mt-4">Test Boarding Pass</h2>
              {renderSteps([
                'Register your organization in the developer portal.',
                "Create a single test boarding pass for use across your organization's systems.",
                'Test boarding pass credentials are activated upon successful creation.',
                'Use the test boarding pass credentials to generate an access token for the UAT platform.',
                'Use the generated access token to authenticate requests to the UAT environment for different Hix Gate Products.',
                'Note: The access token can only authenticate requests to the UAT environment.',
              ])}
              <CButton
                color="primary"
                className="mt-3"
                style={buttonStyles}
                onClick={() => navigate('/facility-onboarding')}
              >
                Create Test Boarding Pass
              </CButton>
            </CTabPane>
            <CTabPane role="tabpanel" aria-labelledby="production-tab" visible={activeKey === 2}>
              <h2 className="mt-4">Production Boarding Pass</h2>
              {renderSteps([
                'Register your organization in the developer portal.',
                'Create a single boarding pass for each system name (only one production boarding pass per system name is allowed).',
                'Provide a public key and private key for each system requiring a valid boarding pass.',
                'Wait for KYC validation and verification before the boarding pass is activated.',
                "Upon successful creation, you'll receive a valid username and password.",
                'Use the provided username and password to generate a valid access token.',
                'Use the generated access token to make REST API requests to the application associated with the boarding pass credentials.',
              ])}

              <CButton
                color="primary"
                className="mt-3"
                style={buttonStyles}
                onClick={() => navigate('/facility-onboarding')}
              >
                Create Production Boarding Pass
              </CButton>
            </CTabPane>
            <CTabPane role="tabpanel" aria-labelledby="tokens-tab" visible={activeKey === 3}>
              <h2 className="mt-4">Obtain Tokens</h2>
              {renderSteps([
                'Make a validated API request to create a user under the gateway associated with your IL client.',
                'Ensure your request is authenticated using the key associated with your client.',
                'Use the generated credentials to make token generation requests.',
                'Use the generated token to make successful requests to the product associated with your boarding pass.',
              ])}
              <CRow className="mt-4">
                <CCol>
                  <CCard>
                    <CCardBody>
                      <CCardTitle>Important Notes</CCardTitle>
                      <CCardText>
                        {renderStepsNotes([
                          'Only authenticated requests to Keycloak can successfully create users on Keycloak realms.',
                          'Invalid requests (without a key associated with any of the clients defined on Keycloak realms) will be denied.',
                          'Always keep your credentials and tokens secure and never share them publicly.',
                        ])}
                      </CCardText>
                    </CCardBody>
                  </CCard>
                </CCol>
              </CRow>
              <CButton
                style={isHovered ? { ...buttonStyles, ...buttonStylesHover } : buttonStyles}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="mt-3"
                onClick={() => navigate('/boarding-pass')}
              >
                Generate Token
              </CButton>
            </CTabPane> */}
            <CTabPane role="tabpanel" aria-labelledby="tokens-tab" visible={activeKey === 4}>
              {/* <h2 className="mt-4">API Docs</h2> */}
              <CRow className="mt-4">
                <CCol>
                  <div>
                    <div>
                      <CCardTitle>
                        <div className="flex justify-between">
                          <span> API Documentation</span>
                          <span className="flex gap-3">
                            <a
                              href="boarding-pass"
                              className="rounded-full px-4 me-4 py-2 my-2 text-[#176bb1] border-1 border-[#176bb1] hover:bg-[#0f4570] hover:text-white"
                            >
                              Create Test Boarding Pass
                            </a>
                            <S3FileDownloader
                              apiDocumentationUrl={`${ENDPOINTS.API_DOCUMENTATION_URL}/${settings.postman_collection_url}`}
                              // apiDocumentationUrl={settings.postman_collection_url}
                              fileName="Kenya_Digital_Superhighway_Postman_Collection.json"
                            />
                          </span>
                        </div>
                      </CCardTitle>
                      <div
                        style={{
                          width: '100%',
                          height: '600px',
                          border: 'none',
                          overflow: 'hidden',
                        }}
                      >
                        <div className="h-full overflow-auto">
                          <div>
                            <SwaggerUI url={`${ENDPOINTS.SPEC_URL}/${settings.swagger_docs_url}`} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CCol>
              </CRow>
            </CTabPane>
          </CTabContent>
        </CCardBody>
      </CCard>
    </CContainer>
  )
}

// export default DeveloperGuide;

// const Docs = () => {
//   const [data, setControlData] = useState(null)

//   if (data == null) {
//     return <EmptyPage />
//   } else {
//     return <div>Docs</div>
//   }
// }

export default Docs
