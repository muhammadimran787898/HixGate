import React from 'react'
import { CCard, CCardBody, CCardHeader, CRow, CCol, CCallout, CBadge } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilSettings, cilCode, cilPuzzle, cilLink, cilCloudDownload } from '@coreui/icons'
import { useNavigate } from 'react-router-dom'
const OverviewPage = () => {
  const navigate = useNavigate()

  const handleNavigation = () => {
    navigate('/boarding-pass')
  }
  return (
    <section id="introduction" className="doc-section mx-6">
      <CRow>
        <CCol>
          <div className="intro-header mb-4">
            <div className="flex justify-between">
              <h2 className="section-title">
                <span className="title-accent"></span>Health Information Exchange (HIE) API GATEWAY
              </h2>
              <div className="version-badge p-3 text-md">
                <CBadge color="primary" >API Version: v1.0</CBadge>
              </div>
            </div>
            <p className="lead">
              Securely access, exchange, and integrate healthcare data across systems through our
              standardized RESTful API endpoints.
            </p>
          </div>

          <div className="intro-section mb-4">
            <h2 className="section-title">
              <span className="title-accent"></span>What is the HIE?
            </h2>
            <p>
              Our Health Information Exchange (HIE) is a secure platform that enables the electronic
              sharing of health-related information among different healthcare information systems.
              The HIE allows healthcare providers, patients, and other stakeholders to appropriately
              access and securely share patients' vital medical information electronically—improving
              the speed, quality, safety, and cost of patient care.
            </p>

            <CCallout color="info" className="mt-3">
              <h5 className="callout-title">
                {/* <CIcon icon={cilSettings} className="me-2" /> */}
                Key Benefits
              </h5>
              <ul className="benefit-list">
                <li>
                  <CIcon icon={cilPuzzle} className="benefit-icon" /> Improved coordination of
                  patient care across multiple providers
                </li>
                <li>
                  <CIcon icon={cilSettings} className="benefit-icon" /> Enhanced medication safety
                  and reduced duplicate testing
                </li>
                <li>
                  <CIcon icon={cilCode} className="benefit-icon" /> Better clinical decision support
                  through comprehensive patient data
                </li>
                <li>
                  <CIcon icon={cilCloudDownload} className="benefit-icon" /> Streamlined
                  administrative processes and reduced operational costs
                </li>
                <li>
                  <CIcon icon={cilLink} className="benefit-icon" /> Enhanced patient engagement
                  through improved information access
                </li>
              </ul>
            </CCallout>
          </div>

          <div className="intro-section mb-4">
            <h2 className="section-title">
              <span className="title-accent"></span>What the HIE API Enables
            </h2>
            <p>
              Our API suite provides developers with the tools to integrate healthcare applications
              directly with our HIE platform, enabling a wide range of capabilities:
            </p>

            <CRow className="feature-cards mt-3">
              <CCol md={6} className="mb-4">
                <CCard className="h-100 border-left-accent">
                  <CCardHeader className="d-flex align-items-center">
                    <CIcon icon={cilCloudDownload} className="me-2 text-primary" />
                    <h5 className="mb-0">Data Retrieval</h5>
                  </CCardHeader>
                  <CCardBody>
                    <p>
                      Access comprehensive patient records, including demographics, encounters,
                      medications, lab results, and clinical documents.
                    </p>
                  </CCardBody>
                </CCard>
              </CCol>

              <CCol md={6} className="mb-4">
                <CCard className="h-100 border-left-accent">
                  <CCardHeader className="d-flex align-items-center">
                    <CIcon icon={cilSettings} className="me-2 text-primary" />
                    <h5 className="mb-0">Interoperability</h5>
                  </CCardHeader>
                  <CCardBody>
                    <p>
                      Seamlessly exchange data using industry-standard formats like FHIR and HL7 to ensure compatibility across healthcare systems.
                    </p>
                  </CCardBody>
                </CCard>
              </CCol>

              <CCol md={6} className="mb-4">
                <CCard className="h-100 border-left-accent">
                  <CCardHeader className="d-flex align-items-center">
                    <CIcon icon={cilPuzzle} className="me-2 text-primary" />
                    <h5 className="mb-0">Integration Services</h5>
                  </CCardHeader>
                  <CCardBody>
                    <p>
                      Connect with EHR systems, patient portals, and other healthcare applications
                      using well-documented API endpoints and webhooks.
                    </p>
                  </CCardBody>
                </CCard>
              </CCol>

              <CCol md={6} className="mb-4">
                <CCard className="h-100 border-left-accent">
                  <CCardHeader className="d-flex align-items-center">
                    <CIcon icon={cilCode} className="me-2 text-primary" />
                    <h5 className="mb-0">Analytics Support</h5>
                  </CCardHeader>
                  <CCardBody>
                    <p>
                      Access anonymized population health data and metrics to drive clinical
                      insights and quality improvement initiatives.
                    </p>
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
          </div>

          <div className="intro-section mb-4">
            <h2 className="section-title">
              <span className="title-accent"></span>Available API Integrations
            </h2>
            <p>
              Our HIE platform offers several API integration options to meet various healthcare
              data exchange needs:
            </p>

            <div className="integration-list mt-3">
              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Patient Data Access</h4>
                  <CBadge color="success" className="ms-auto">
                    FHIR R4
                  </CBadge>
                </div>
                <p>
                  Access comprehensive patient records including demographics, clinical data,
                  medication history, allergies, and immunizations. Supports search by various
                  parameters.
                </p>
              </div>

              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Shared Health Record Access</h4>
                  <CBadge color="success" className="ms-auto">
                    SHR
                  </CBadge>
                </div>
                <p>
                  Access, store, and search standardized clinical information including patient
                  summaries, hospital discharge records, and clinical notes with complete contextual
                  data.
                </p>
              </div>

              {/* <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Clinical Documents API</h4>
                  <CBadge color="success" className="ms-auto">C-CDA</CBadge>
                </div>
                <p>
                  Retrieve, submit and query clinical documents such as Continuity of Care Documents (CCDs), 
                  discharge summaries, and progress notes with full metadata support.
                </p>
              </div> */}

              {/* <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Notification API</h4>
                  <CBadge color="info" className="ms-auto">Webhooks</CBadge>
                </div>
                <p>
                  Subscribe to real-time event notifications for patient admissions, discharges, 
                  transfers, and other clinical events to coordinate care effectively.
                </p>
              </div> */}

              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Provider Directory Access</h4>
                  <CBadge color="success" className="ms-auto">
                    FHIR R4
                  </CBadge>
                </div>
                <p>
                  Access comprehensive directory of healthcare providers, organizations, and
                  facilities within the HIE network, including specialties and contact information.
                </p>
              </div>

              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Claims Integration Access</h4>
                  <CBadge color="info" className="ms-auto">
                    SHA
                  </CBadge>
                </div>
                <p>
                  Submit and track insurance claims to Social Health Authority (SHA) directly from
                  your HMIS. Automate claims submission, monitor approval status, and retrieve
                  payment information through secure, standardized API endpoints.
                </p>
              </div>

              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>Consent Management API</h4>
                  <CBadge color="warning" className="ms-auto">
                    OAuth 2.0
                  </CBadge>
                </div>
                <p>
                  Manage patient consent directives for data sharing, enabling granular privacy
                  controls and compliance with regulatory requirements.
                </p>
              </div>

              <div className="integration-item">
                <div className="integration-header">
                  <CIcon icon={cilLink} className="me-2 text-primary" />
                  <h4>FHIR Resources API</h4>
                  <CBadge color="primary" className="ms-auto">
                    FHIR R4
                  </CBadge>
                </div>
                <p>
                  Access healthcare data using the industry-standard FHIR (Fast Healthcare
                  Interoperability Resources) protocol. Query and retrieve structured clinical data
                  including patients, encounters, observations, medications, and more through
                  RESTful API endpoints compliant with FHIR R4 specifications.
                </p>
              </div>
            </div>
          </div>

          <div className="intro-section">
            <h2 className="section-title">
              <span className="title-accent"></span>Getting Started
            </h2>
            <p>Ready to integrate with our HIE platform? Follow these steps to begin:</p>

            <div className="getting-started-container">
              <div className="getting-started-timeline">
                <div className="timeline-item">
                  <div className="timeline-icon">
                    <span>1</span>
                  </div>
                  <div className="timeline-content">
                    <h4>Get Started with Sandbox Access</h4>
                    <p>
                      Onboard onto the AfyaLink platform and receive immediate access to our
                      developer sandbox environment to begin building and testing.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-icon">
                    <span>2</span>
                  </div>
                  <div className="timeline-content">
                    <h4>Review API Documentation</h4>
                    <p>Explore the detailed documentation for each available endpoint.</p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-icon">
                    <span>3</span>
                  </div>
                  <div className="timeline-content">
                    <h4>Test in Sandbox</h4>
                    <p>
                      Use our testing environment with sample data to build and validate your
                      integration.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-icon">
                    <span>4</span>
                  </div>
                  <div className="timeline-content">
                    <h4>Complete Security Review</h4>
                    <p>
                      Ensure your implementation meets our security requirements and HIPAA
                      compliance standards.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-icon">
                    <span>5</span>
                  </div>
                  <div className="timeline-content">
                    <h4>Deploy to Production</h4>
                    <p>Once approved, migrate your integration to our production environment.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="cta-container">
              <div className="cta-card">
                <h3>Ready to integrate with our HIE API?</h3>
                <p>
                  Get started today and unlock powerful healthcare data capabilities for your
                  applications.
                </p>
                <button className="btn btn-primary btn-lg" onClick={handleNavigation}>
                  Request Production Access
                </button>
              </div>
            </div>
          </div>
        </CCol>
      </CRow>

      <style jsx>{`
        .intro-header {
          padding-bottom: 2rem;
          border-bottom: 1px solid #e9ecef;
        }

        .version-badge {
          margin-top: 1rem;
        }

        .intro-section {
          padding: 1.5rem 0;
        }

        .section-title {
          position: relative;
          font-size: 1.8rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          display: inline-block;
        }

        // .section-title:after {
        //   content: '';
        //   position: absolute;
        //   left: 0;
        //   bottom: 0;
        //   height: 4px;
        //   width: 60px;
        //   background-color: #3c91e6;
        // }

        .callout-title {
          font-size: 1.25rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          color: #2c3e50;
        }

        .benefit-list {
          list-style-type: none;
          padding-left: 0.25rem;
        }

        .benefit-list li {
          margin-bottom: 0.75rem;
          padding-left: 0.5rem;
          display: flex;
          align-items: center;
        }

        .benefit-icon {
          color: #3c91e6;
          margin-right: 0.75rem;
          flex-shrink: 0;
        }

        .border-left-accent {
          border-left: 4px solid #3c91e6;
        }

        .integration-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .integration-item {
          padding: 1.5rem;
          border: 1px solid #e9ecef;
          border-radius: 0.5rem;
          background-color: #f8f9fa;
          transition: all 0.2s ease;
        }

        .integration-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          border-color: #3c91e6;
        }

        .integration-header {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
        }

        .getting-started-container {
          margin: 2rem 0;
        }

        .getting-started-timeline {
          position: relative;
          padding: 1rem 0;
        }

        .getting-started-timeline:before {
          content: '';
          position: absolute;
          height: 100%;
          width: 4px;
          background: #3c91e6;
          left: 20px;
          top: 0;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 2rem;
          padding-left: 60px;
        }

        .timeline-icon {
          position: absolute;
          left: 0;
          top: 0;
          width: 45px;
          height: 45px;
          background: #3c91e6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }

        .timeline-icon span {
          color: white;
          font-weight: bold;
          font-size: 1.25rem;
        }

        .timeline-content {
          background: #f8f9fa;
          padding: 1.25rem;
          border-radius: 0.5rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          border-left: 4px solid #3c91e6;
        }

        .timeline-content h4 {
          margin-top: 0;
          color: #2c3e50;
          font-weight: 600;
        }

        .timeline-content p {
          margin-bottom: 0;
        }

        .cta-container {
          margin-top: 3rem;
        }

        .cta-card {
          background: linear-gradient(135deg, #4e73df 0%, #3c91e6 100%);
          padding: 2.5rem;
          border-radius: 0.75rem;
          color: white;
          text-align: center;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .cta-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .cta-card .btn {
          margin-top: 1.5rem;
          background-color: white;
          color: #3c91e6;
          border: none;
          font-weight: 600;
          padding: 0.75rem 1.5rem;
          transition: all 0.2s;
        }

        .cta-card .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          background-color: #f8f9fa;
        }
      `}</style>
    </section>
  )
}

export default OverviewPage
