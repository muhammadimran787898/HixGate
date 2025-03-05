import React, { useState } from 'react';
import { CCard, CCardBody, CCallout, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilCode, cilNotes, cilWarning } from '@coreui/icons';

const AuthenticationPage = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section id="authentication" className="doc-section">
      <h1 className="section-title"><span className="title-accent"></span>Authentication</h1>
      
      <div className="auth-intro mb-4">
        <p>
          The HIE API uses a two-step authentication process to ensure secure access to healthcare data.
          First, you'll use Basic Authentication to obtain a JWT token, then use that token for subsequent API requests.
        </p>
      </div>

      <div className="auth-flow mb-5">
        <h2 className="section-subtitle"><CIcon icon={cilLockLocked} className="me-2" />Authentication Flow</h2>
        
        <div className="auth-steps">
          <div className="auth-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Basic Authentication</h3>
              <p>
                Use your username and password to make a request to the token endpoint. 
                These credentials are provided when you register for API access.
              </p>
            </div>
          </div>
          
          <div className="auth-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Token Retrieval</h3>
              <p>
                The API returns a JWT token in the response. This token is valid for a single API session.
              </p>
            </div>
          </div>
          
          <div className="auth-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>API Requests</h3>
              <p>
                Include the JWT token in the Authorization header of all subsequent API requests using
                the Bearer authentication scheme.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CCallout color="warning" className="mb-4">
        <h4><CIcon icon={cilWarning} className="me-2" />Security Notes</h4>
        <p>
          JWT tokens are sensitive authentication credentials. Never share them or store them
          insecurely. Each token is valid for a limited time only and should be used for a single session.
        </p>
      </CCallout>

      <div className="step-details mb-5">
        <h2 className="section-subtitle"><CIcon icon={cilNotes} className="me-2" />Step 1: Obtaining a JWT Token</h2>
        
        <p>
          To get started with the HIE API, you need to obtain a JWT token using your API credentials.
          Make a request to the token endpoint with Basic Authentication.
        </p>

        <div className="code-examples mt-4">
          <CCard className="mb-4">
            <CNav variant="tabs">
              <CNavItem>
                <CNavLink
                  active={activeTab === 1}
                  onClick={() => setActiveTab(1)}
                >
                  cURL
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 2}
                  onClick={() => setActiveTab(2)}
                >
                  Python
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 3}
                  onClick={() => setActiveTab(3)}
                >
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
{`curl -X GET "https://api.hie.org/v1/hie-auth?key=<your-key>" \\
  -H "Authorization: Basic <base64-encoded-credentials>" \\
  -H "Content-Type: application/json"`}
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

# Your API credentials
username = "<Username>"
password = "<Password>"

# Base64 encode the credentials
credentials = base64.b64encode(f"{username}:{password}".encode()).decode()

# API endpoint
url = "https://api.hie.org/v1/hie-auth"

# Headers
headers = {
    "Authorization": f"Basic {credentials}",
    "Content-Type": "application/json"
}

# Parameters
params = {
    "key": "<your-key>"
}

# Make the request
response = requests.get(url, headers=headers, params=params)

# Get the JWT token
if response.status_code == 200:
    token = response.text
    print(f"JWT Token: {token}")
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
{`// Function to get JWT token
async function getJwtToken() {
  // Your API credentials
  const username = "<Username>";
  const password = "<Password>";
  
  // Base64 encode the credentials
  const credentials = btoa(\`\${username}:\${password}\`);
  
  // API endpoint
  const url = "https://api.hie.org/v1/hie-auth?key=<your-key>";
  
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": \`Basic \${credentials}\`,
        "Content-Type": "application/json"
      }
    });
    
    if (response.ok) {
      const token = await response.text();
      console.log("JWT Token received");
      return token;
    } else {
      throw new Error(\`Error: \${response.status} - \${await response.text()}\`);
    }
  } catch (error) {
    console.error("Failed to get JWT token:", error);
    throw error;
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
        <h2 className="section-subtitle"><CIcon icon={cilNotes} className="me-2" />Step 2: Using the JWT Token</h2>
        
        <p>
          Once you have obtained a JWT token, include it in the Authorization header of all subsequent API requests
          using the Bearer authentication scheme.
        </p>

        <div className="code-examples mt-4">
          <CCard className="mb-4">
            <CNav variant="tabs">
              <CNavItem>
                <CNavLink
                  active={activeTab === 1}
                  onClick={() => setActiveTab(1)}
                >
                  cURL
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 2}
                  onClick={() => setActiveTab(2)}
                >
                  Python
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  active={activeTab === 3}
                  onClick={() => setActiveTab(3)}
                >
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
{`curl -X GET "https://api.hie.org/v1/patients" \\
  -H "Authorization: Bearer <your-jwt-token>" \\
  -H "Content-Type: application/json"`}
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
url = "https://api.hie.org/v1/patients"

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
  const url = "https://api.hie.org/v1/patients";
  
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
    console.error("Failed to fetch patients:", error);
    throw error;
  }
}

// Example usage
async function main() {
  try {
    // First, get the JWT token
    const token = await getJwtToken();
    
    // Then, make an authenticated API request
    const patients = await fetchPatients(token);
    console.log("Patients:", patients);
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
        <h2 className="section-subtitle"><CIcon icon={cilCode} className="me-2" />Error Responses</h2>
        
        <p>
          If authentication fails, the API will return one of the following error responses:
        </p>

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
              <td>The provided credentials do not have permission to access the requested resource</td>
            </tr>
          </tbody>
        </table>
      </div>

      <CCallout color="info" className="mb-4">
        <h4>Token Expiration</h4>
        <p>
          JWT tokens are valid for 30 minutes after issuance. When a token expires, you'll need to obtain
          a new one using Basic Authentication. We recommend implementing token refresh logic in your application.
        </p>
      </CCallout>

      <style jsx>{`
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
        
        .error-table th, .error-table td {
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
  );
};

export default AuthenticationPage;