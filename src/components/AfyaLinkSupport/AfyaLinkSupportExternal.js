import React from 'react'
import { CCard, CCardBody, CButton, CContainer, CRow, CCol } from '@coreui/react'
import { Mail } from 'lucide-react'
import LandingPageHeader from '../LandingPageHeader/LandingPageHeader'

const AfyaLinkSupportExternal = () => {
  const supportEmail = 'support@dha.go.ke'

  const handleEmailClick = (e) => {
    e.preventDefault()
    window.open(`mailto:${supportEmail}`, '_blank')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <LandingPageHeader />

      <div className="flex-grow-1 d-flex align-items-center justify-content-center py-4 py-md-5">
        <CContainer>
          <CCard className="border-0 shadow mx-auto" style={{ maxWidth: '900px' }}>
            <CCardBody className="p-4 p-md-5">
              <CRow className="justify-content-center">
                <CCol
                  xs={12}
                  md={10}
                  lg={8}
                  className="flex flex-col text-center items-center justify-center"
                >
                  <img
                    src="https://42f2671d685f51e10fc6-b9fcecea3e50b3b59bdc28dead054ebc.ssl.cf5.rackcdn.com/illustrations/contact_us_15o2.svg"
                    alt="Support Illustration"
                    className="img-fluid mb-4"
                    style={{ maxWidth: '400px', width: '100%', height: 'auto' }}
                  />
                  <h1 className="text-[#176BB0] mb-4 display-5">Need Assistance?</h1>
                  <p className="lead mb-5">
                    {`Our dedicated support team is here to help you with any questions or concerns
                    you may have. We're committed to ensuring your experience with AfyaLink is
                    smooth and effective.`}
                  </p>
                  <CButton
                    // color="primary"
                    size="lg"
                    className="px-4 py-2 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ minWidth: '200px', backgroundColor: '#176BB0', color: 'white' }}
                    onClick={handleEmailClick}
                  >
                    <Mail className="me-2" size={20} />
                    Contact Support
                  </CButton>
                  <p className="text-muted">Email us at: {supportEmail}</p>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>
        </CContainer>
      </div>
    </div>
  )
}

export default AfyaLinkSupportExternal
