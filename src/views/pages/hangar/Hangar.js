import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardHeader,
  CFormInput,
  CButton,
  CImage,
} from '@coreui/react'

const Hangar = () => {
  const [data, setControlData] = useState('null')

  if (data == null) {
    return <EmptyPage />
  } else {
    return (
      <CContainer>
        <CRow className="my-4">
          <CCol>
            <h1>One Click Apps for your Frappe Sites</h1>
            <p>
              Extend functionality of your Frappe sites by finding an app that suits you and install
              it in a few steps.
            </p>
          </CCol>
        </CRow>
        <CRow>
          <CCol md="3">
            <CCard>
              <CCardHeader>Categories</CCardHeader>
              <CCardBody>
                <ul>
                  <li>Accounting</li>
                  <li>Analytics</li>
                  <li>Business</li>
                  <li>Communication</li>
                  <li>Customer Relations</li>
                  <li>Developer</li>
                  <li>E-Commerce</li>
                  <li>Extension</li>
                  <li>Featured</li>
                  <li>Frappe CRM (Integration)</li>
                  <li>Healthcare</li>
                  <li>Human Resources</li>
                  <li>Integrations</li>
                  <li>Localization</li>
                  <li>Marketing</li>
                  <li>Mobile</li>
                  <li>Non-Profit</li>
                  <li>Productivity</li>
                  <li>Retail</li>
                  <li>Storage</li>
                  <li>Support</li>
                  <li>Themes</li>
                  <li>Utilities</li>
                  <li>Website</li>
                </ul>
              </CCardBody>
            </CCard>
          </CCol>
          <CCol md="9">
            <CRow>
              <CCol>
                <CFormInput type="search" placeholder="Search for apps" />
                <CButton color="primary" className="mt-2">
                  Search
                </CButton>
              </CCol>
            </CRow>
            <CRow className="my-4">
              <CCol>
                <h2>Featured Apps</h2>
              </CCol>
            </CRow>
            <CRow>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/frappe-builder-image.png" />
                  <CCardBody>
                    <CCardTitle>Frappe Builder</CCardTitle>
                    <CCardText>Low-code website builder for designers and developers</CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/gameplan-image.png" />
                  <CCardBody>
                    <CCardTitle>Gameplan</CCardTitle>
                    <CCardText>
                      Delightful, open-source, work communication tool for remote teams
                    </CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/frappe-crm-image.png" />
                  <CCardBody>
                    <CCardTitle>Frappe CRM</CCardTitle>
                    <CCardText>
                      Modern and 100% Open-source CRM solution to supercharge your sales...
                    </CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
            {/* Repeat the above block for other featured apps */}
            <CRow className="my-4">
              <CCol>
                <h2>Most Installed</h2>
              </CCol>
            </CRow>
            <CRow>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/erpnext-image.png" />
                  <CCardBody>
                    <CCardTitle>ERPNext</CCardTitle>
                    <CCardText>Worlds best free and open source ERP</CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/email-delivery-service-image.png" />
                  <CCardBody>
                    <CCardTitle>Email Delivery Service</CCardTitle>
                    <CCardText>A plug and play email delivery service for Frappe Cloud.</CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md="4">
                <CCard>
                  <CImage variant="top" src="path/to/india-compliance-image.png" />
                  <CCardBody>
                    <CCardTitle>India Compliance</CCardTitle>
                    <CCardText>
                      Simple, yet powerful compliance solutions for Indian businesses
                    </CCardText>
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
            {/* Repeat the above block for other most installed apps */}
          </CCol>
        </CRow>
      </CContainer>
    )
  }
}

export default Hangar
