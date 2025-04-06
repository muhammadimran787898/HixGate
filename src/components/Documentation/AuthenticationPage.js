import React, { useState } from 'react'
import {
  CCard,
  CCardBody,
  CCallout,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CButton,
  CBadge,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilCode, cilNotes, cilWarning, cilCheckCircle } from '@coreui/icons'
import CredentialExplanation from './CredentialExplanation'
import { cilBadge, cilUserFollow, cilImage, cilX, cilShieldAlt } from '@coreui/icons'
import ImageModal from './ShowImageModal'
import { Sidebar } from '@src/_nav'
import ViewAPIDocsCTA from './ViewAPIDocsCTA'
import { ENDPOINTS } from '@src/api/apiConfig'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'
import S3FileDownloader from '../S3FileDownloader'
const AuthenticationPage = () => {
  const [activeTab, setActiveTab] = useState(1)
  const [showImageModal, setShowImageModal] = useState(false)
  const apidog_documentation_fetch_client = `https://www.apidog.com/apidoc/shared-8b76f465-ff80-4fb5-8b8e-99d6744f7b1e/api-14328000`
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()

  const handleNavigation = () => {
    window.open('https://afyalink.dha.go.ke/wiki/product-documentation-overview', '_blank')
  }
  const apiDocumentationUrl2 = `${ENDPOINTS.API_DOCUMENTATION_URL}/${settings.postman_collection_url}`
  console.log(apiDocumentationUrl2)

  return (
    <section id="authentication" className="doc-section mx-4 px-4">
      {/* <Sidebar/> */}

      <div className="flex justify-between items-center mb-4">
        <h1 className="section-title">
          <span className="title-accent"></span>Getting Started
        </h1>
        <div className="space-x-2 flex">
          <a href={'/docs/swagger'} target='blank' className="inline-block ">
            <button className="rounded-3xl px-4 py-2 bg-green-600 text-white hover:bg-green-700 transition-colors duration-200 text-md font-medium">
              View APIs in Interactive Docs
            </button>
          </a>
          <S3FileDownloader
            apiDocumentationUrl={`${ENDPOINTS.API_DOCUMENTATION_URL}/${settings.postman_collection_url}`}
            fileName="Kenya_Digital_Superhighway_Postman_Collection.json"
            className="rounded-md px-4 py-2 bg-[#176bb1] text-white hover:bg-[#0f4570] transition-colors duration-200 text-sm font-medium"
          />
        </div>
        {/* <a href={apidog_documentation_fetch_client} target="_blank" className="inline-block">
          <CBadge color="success" className="cursor-pointer px-3 py-2">
            Download Postman Collection
          </CBadge>
        </a> */}
      </div>
      <p className="text-xl">Getting connected to the HIE</p>
      <div className="auth-intro mb-4">
        <p>
          The HIE API uses a two-step authentication process to ensure secure access to healthcare
          data. First, you'll use Basic Authentication to obtain a JWT token, then use that token
          for subsequent API requests.
        </p>
      </div>
      <div className="auth-flow mb-5">
        <h2 className="section-subtitle">
          <CIcon icon={cilCode} className="me-2" />
          Authentication Flow
        </h2>

        <div className="auth-steps">
          <div className="auth-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Basic Authentication</h3>
              <p>
                Use your username and password to make a request to the token endpoint. These
                credentials are provided when you register for API access.
              </p>
            </div>
          </div>

          <div className="auth-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Token Retrieval</h3>
              <p>
                The API returns a JWT token in the response. This token is valid for a single API
                session.
              </p>
            </div>
          </div>

          <div className="auth-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>API Requests</h3>
              <p>
                Include the JWT token in the Authorization header of all subsequent API requests
                using the Bearer authentication scheme.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="step-details mb-5">
        <h2 className="section-subtitle">
          <CIcon icon={cilLockLocked} className="me-2" />
          Step 1: Obtaining Basic Authentication
        </h2>

        <p>
          Before you can request a JWT token, you need to set up Basic Authentication using your HIE
          account credentials. You'll need to register for an account in the HIE Developer Portal to
          receive your API username and password.
        </p>

        <div className="image-container mt-3 mb-4">
          <div className="image-caption mt-2">
            <strong>
              Finding Your API Credentials:
              <span className="ms-1">
                <ImageModal
                  title="API Credentials"
                  imageSrc="/public/ALCredentials.png"
                  description="Screenshot of the HIE Developer Portal credentials section showing the location of Agent ID, Consumer Key, Secret, Username, and Password fields."
                />
              </span>
            </strong>
            <p className="mt-2 text-muted">
              To access your API credentials, log in to the <strong>HIE Developer Portal</strong>{' '}
              and navigate to the <strong>Credentials</strong> menu. Select your issued{' '}
              <strong>UAT</strong>
              credentials and click <strong>"View"</strong>. Scroll down to the API Credentials
              section, where your credentials will be displayed.
            </p>
          </div>
        </div>
        <CredentialExplanation />
        <div className="alert alert-info">
          <strong>Note:</strong> Keep your API credentials secure and never share them publicly. If
          you believe your credentials have been compromised, you should regenerate them immediately
          from the AfyaLink Portal.
        </div>
      </div>
      <div className="step-details mb-5">
        <h2 className="section-subtitle">
          <CIcon icon={cilNotes} className="me-2" />
          Step 2: Obtaining a JWT Token
        </h2>

        <p>
          Once you have your Basic Authentication credentials, you can obtain a JWT token using the
          HIE API. Make a request to the token endpoint using your Basic Authentication credentials.
        </p>

        <div className="code-examples mt-4">
          <CCard className="mb-4">
            <CNav variant="tabs">
              <CNavItem>
                <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
                  cURL
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)}>
                  Python
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink active={activeTab === 3} onClick={() => setActiveTab(3)}>
                  JavaScript
                </CNavLink>
              </CNavItem>
            </CNav>
            <CCardBody>
              <CTabContent>
                <CTabPane visible={activeTab === 1}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`curl -X GET "{base_url}/v1/hie-auth?key=YOUR-CONSUMER-KEY" \\
  -H "Authorization: Basic $(echo -n 'YOUR-USERNAME:YOUR-PASSWORD' | base64)"`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
                <CTabPane visible={activeTab === 2}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`import requests
import base64

# Credentials
username = "YOUR-USERNAME"
password = "YOUR-PASSWORD"
consumer_key = "YOUR-CONSUMER-KEY"

# Create Basic Auth header
credentials = f"{username}:{password}"
basic_auth = base64.b64encode(credentials.encode()).decode()

# Make the request
response = requests.get(
    f"{base_url}/v1/hie-auth?key={consumer_key}",
    headers={
        "Authorization": f"Basic {basic_auth}"
    }
)

# Get the JWT token
token = response.json()["token"]`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
                <CTabPane visible={activeTab === 3}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`const base64 = require("base-64");

// Credentials
const username = "YOUR-USERNAME";
const password = "YOUR-PASSWORD";
const consumerKey = "YOUR-CONSUMER-KEY";
const baseUrl = "YOUR-BASE-URL"; // Define your API base URL

// Create Basic Auth header
const credentials = \`\${username}:\${password}\`;
const basicAuth = base64.encode(credentials);

// Make the request
async function getToken() {
  try {
    const response = await fetch(\`\${baseUrl}/v1/hie-auth?key=\${consumerKey}\`, {
      method: "GET",
      headers: {
        "Authorization": \`Basic \${basicAuth}\`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }

    const data = await response.json();
    console.log("JWT Token:", data.token);
    return data.token;
  } catch (error) {
    console.error("Error fetching token:", error);
  }
}

// Call the function
getToken();
`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
              </CTabContent>
            </CCardBody>
          </CCard>
        </div>

        <h3 className="mt-4">Response Example</h3>
        <div className="code-block response-example">
          <pre>
            <code>
              eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJIZXkiOiJUaGlzIGlzIGEgcHJlbWl1bSBqd3QgdG9rZW4iLCJpYXQiOjE2MDQ0NDQzODN9.NGICNchoWKN9wy1ww7R9kIfvchs-R9ZrsYxvFUB5Sms
            </code>
          </pre>
        </div>
      </div>

      <div className="step-details mb-5">
        <h2 className="section-subtitle">
          <CIcon icon={cilNotes} className="me-2" />
          Step 3: Using the JWT Token
        </h2>

        <p>
          Once you have obtained a JWT token, include it in the Authorization header of all
          subsequent API requests using the Bearer authentication scheme.
        </p>

        <div className="code-examples mt-4">
          <CCard className="mb-4">
            <CNav variant="tabs">
              <CNavItem>
                <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
                  cURL
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)}>
                  Python
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink active={activeTab === 3} onClick={() => setActiveTab(3)}>
                  JavaScript
                </CNavLink>
              </CNavItem>
            </CNav>
            <CCardBody>
              <CTabContent>
                <CTabPane visible={activeTab === 1}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`curl -X GET "{base_url}/v1/facility-search?facility_code=FACILITY_CODE_HERE" \\
    -H "Authorization: Bearer TOKEN_HERE"`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
                <CTabPane visible={activeTab === 2}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`import requests

# JWT token from previous step
jwt_token = "<your-jwt-token>"

# API endpoint
url = "{base_url}/v1/facility-search?facility_code=FACILITY_CODE_HERE"

# Headers with JWT token
headers = {
    "Authorization": f"Bearer {jwt_token}",
    "Content-Type": "application/json"
}

# Make the request
response = requests.get(url, headers=headers)

# Process the response
if response.status_code == 200:
    data = response.json()
    print("Response data:", data)
else:
    print(f"Error: {response.status_code} - {response.text}")`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
                <CTabPane visible={activeTab === 3}>
                  <div className="code-block">
                    <pre>
                      <code>
                        {`// Function to make authenticated API request
async function fetchPatients(jwtToken) {
  // API endpoint
  const url = "{base_url}/v1/facility-search?facility_code=FACILITY_CODE_HERE";
  
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": \`Bearer \${jwtToken}\`,
        "Content-Type": "application/json"
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      throw new Error(\`Error: \${response.status} - \${await response.text()}\`);
    }
  } catch (error) {
    console.error("Failed to fetch facilities:", error);
    throw error;
  }
}

// Example usage
async function main() {
  try {
    // First, get the JWT token
    const token = await getJwtToken();
    
    // Then, make an authenticated API request
    const facilities = await fetchFacilities(token);
    console.log("Facilities:", facilities);
  } catch (error) {
    console.error("Error in main flow:", error);
  }
}`}
                      </code>
                    </pre>
                  </div>
                </CTabPane>
              </CTabContent>
            </CCardBody>
          </CCard>
        </div>
      </div>
      <div className="auth-errors mb-5">
        <h2 className="section-subtitle">
          <CIcon icon={cilCode} className="me-2" />
          Error Responses
        </h2>

        <p>If authentication fails, the API will return one of the following error responses:</p>

        <table className="error-table">
          <thead>
            <tr>
              <th>Status Code</th>
              <th>Error Message</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>401</td>
              <td>Unauthorized</td>
              <td>Invalid credentials provided for Basic Authentication</td>
            </tr>
            <tr>
              <td>401</td>
              <td>Invalid token</td>
              <td>The JWT token is invalid or has expired</td>
            </tr>
            <tr>
              <td>403</td>
              <td>Forbidden</td>
              <td>
                The provided credentials do not have permission to access the requested resource
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <CCallout color="info" className="mb-4">
        <h4>Token Expiration</h4>
        <p>
          JWT tokens are valid for less than 30 seconds after issuance. When a token expires, you'll
          need to obtain a new one using Basic Authentication.
        </p>
      </CCallout>

      <ViewAPIDocsCTA />
      <style jsx>{`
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
        .section-title {
          position: relative;
          font-size: 2rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          display: inline-block;
        }

        .section-title:after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          height: 4px;
          width: 60px;
          background-color: #3c91e6;
        }

        .section-subtitle {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          color: #2c3e50;
        }

        .auth-steps {
          position: relative;
          margin: 2rem 0;
        }

        .auth-step {
          display: flex;
          margin-bottom: 2rem;
          position: relative;
        }

        .auth-step:not(:last-child):after {
          content: '';
          position: absolute;
          left: 20px;
          top: 50px;
          bottom: -30px;
          width: 2px;
          background-color: #3c91e6;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #3c91e6;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          margin-right: 1.5rem;
          flex-shrink: 0;
        }

        .step-content {
          flex-grow: 1;
        }

        .step-content h3 {
          margin-top: 0;
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .code-block {
          background-color: #2d3748;
          border-radius: 0.5rem;
          padding: 1rem;
          overflow-x: auto;
        }

        .code-block pre {
          margin: 0;
        }

        .code-block code {
          color: #f8f9fa;
          font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
          font-size: 0.9rem;
          white-space: pre;
        }

        .response-example {
          background-color: #1a202c;
        }

        .error-table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }

        .error-table th,
        .error-table td {
          border: 1px solid #e2e8f0;
          padding: 0.75rem;
          text-align: left;
        }

        .error-table th {
          background-color: #f8f9fa;
          font-weight: 600;
          color: #2c3e50;
        }

        .error-table tr:nth-child(even) {
          background-color: #f8f9fa;
        }

        .error-table tr:hover {
          background-color: #edf2f7;
        }
      `}</style>
    </section>
  )
}

export default AuthenticationPage
