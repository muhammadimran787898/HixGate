import React, { useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CBadge,
  CAlert,
  CButton,
} from '@coreui/react'
import { FiCheck } from 'react-icons/fi'
import { FaCircleCheck } from 'react-icons/fa6'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import { cilCopy, cilLockLocked, cilCheck } from '@coreui/icons'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import { useNavigate } from 'react-router-dom'
import { ENDPOINTS } from '@src/api/apiConfig'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'
const PatientResourcePage = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [copied, setCopied] = useState(false)
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Example fetch patient API request
  const fetchPatientCode = `curl -X GET "{base_url}/v3/client-registry/fetch-client?identification_type=National ID&identification_number=xxxxxxxx&agent=SAFARICOM-CONSORTIUM-SANDBOX" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"`

  // Example fetch patient API response
  const fetchPatientResponse = `{
  "message": {
    "total": 2,
    "result": [
      {
        "_id": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna",
        "resourceType": "Patient",
        "id": "CR0000000000000-2",
        "meta": {
          "versionId": "1",
          "creationTime": "2024-09-28 14:06:35.296678",
          "lastUpdated": "2024-09-28 14:17:20.919576",
          "source": "http://hiebase_url.health"
        },
        "originSystem": {
          "system": "ONE PATIENT SYS",
          "record_id": ""
          ...
        }
      }
    ]
  }
}`

  // Example update patient API request
  const updatePatientCode = `curl -X PUT "{base_url}/v3/update-client" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  --data-raw '{
    "id": "CRxxxxxxxxxxxx-x",
    "agent": "SAFARICOM-CONSORTIUM-SANDBOX",
    "encrypted_pin": "1+kUOXTbjKd1I1ISeExmRTTqv80/ZHqCMox7YubOdvHH5AmI81VsAbWV3nbg61YerVfodJh9s3/4jzyFAWvUvlaIJ2aN09SEW7ZgjfNYEQ0te50b7jsu26DmzYVsNA3iG5ZsSMyaGY+Hpkd7YXZ8qJJ3HcUjvlIb58nIIKAVfw8obIFhbtLP8SnwO4X1EA5Q2OkyKG1YnNtqdtbCp90c1Dy6S1lxpdSMzAhZ1V6xcpzim8tX+O2RpFabSqgsiglOK1g1hgo1UVqhV14LGhg01nP/i3zt5oKCU7zPHxf324C6xDw6oGsfSsM4nKvOaW8q51roWLNL1ECdoL+Viwz==",
    "email": "",
    "phone": "",
    "county": "",
    "sub_county": ""
  }'`

  // Example eligibility check API request
  const eligibilityCheckCode = `curl -X GET "{base_url}/uat/v2/eligibility?identification_type=National ID&identification_number=12345678" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"`

  // Example eligibility check API response
  const eligibilityCheckResponse = `{
  "message": {
    "id": "CR0000000000000-2",
    "eligible": 1,
    "reason": "Employer by-product for this member not found.",
    "possible_solution": "Employer to submit by-product for Eligibility processing",
    "eligible_nhif": 0,
    "transition_status": "12345678 Not in NHIF transition records",
    "eligible_employee": true,
    "policy_end_employer": null,
    "ep_code": 200,
    "NhifPrepaidEnd": null,
    "request_id_type": 2,
    "request_id_number": "2897398",
    "isNHIFPrepaid": false,
    "message": "The individual is covered"
  }
}`

  const apidog_documentation_fetch_client = `https://www.apidog.com/apidoc/shared-8b76f465-ff80-4fb5-8b8e-99d6744f7b1e/api-14328000`
  const dowloadPostmanCollectionLink = `${ENDPOINTS.API_DOCUMENTATION_URL}/${settings.postman_collection_url}`
  console.log(url)
  return (
    <div className="patient-resource-page">
      <div className="">
        <div className="flex justify-between items-center mb-4">
          <h1 className="section-title">Patient Reference</h1>
          <div className="space-x-2">
            <a href={apidog_documentation_fetch_client} target="_blank" className="inline-block">
              <CBadge color="primary" className="cursor-pointer px-3 py-2">
                Try APIs in Interactive Docs
              </CBadge>
            </a>
            <a href={dowloadPostmanCollectionLink} target="_blank" className="inline-block">
              <CBadge color="success" className="cursor-pointer px-3 py-2">
                Download Postman Collection
              </CBadge>
            </a>
          </div>
        </div>

        <p className="text-lg mb-2">
          Manage patient identity and information across the healthcare network.
        </p>
      </div>

      {/* <CCard className="mb-4 border-top-0 rounded-t-none shadow"> */}
      <CCardBody>
        <p className="text-gray-600 mb-4">
          The Patient resource represents an individual receiving healthcare services within the HIE
          network. It contains demographic information, identifiers, and contact details necessary
          for healthcare coordination across facilities. All Patient resource APIs require JWT
          authentication.{' '}
          <a href="/docs/getting-started" className="text-primary hover:underline">
            Learn how to obtain your JWT token here
          </a>
          .
        </p>
        <CTabContent>
          <h1 className="text-2xl font-bold mb-3">Patient Resource Overview</h1>
          <p className="mb-3">
            The Patient resource represents the core demographic and identification information for
            individuals receiving healthcare services within the network. It serves as the
            foundation for all clinical and administrative data exchanges related to the individual.
          </p>

          <h3 className="text-xl text-muted mt-4 mb-2">Patient Identifiers</h3>
          <p className="mb-3">Patients can be identified using several unique identifiers:</p>
          <ul className="list-disc pl-6 mb-4">
            <li className="mb-1">
              <strong>HIE Patient ID</strong>: The primary identifier assigned by the HIE system
              (starts with "CR")
            </li>
            <li className="mb-1">
              <strong>National ID</strong>: Government-issued identification numbers
            </li>
            <li className="mb-1">
              <strong>Mandate Number</strong>: Mandate Number ID Type
            </li>
            <li className="mb-1">
              <strong>Alien ID</strong>: Alien ID Type
            </li>
            <li className="mb-1">
              <strong>KRA PIN</strong>: Kenya Revenue Authority Personal Identification Number
            </li>
            <li className="mb-1">
              <strong>Temporary ID</strong>: Temporary identification number
            </li>
            <li className="mb-1">
              <strong>Passport Number</strong>: International travel document identifier
            </li>
            <li className="mb-1">
              <strong>Birth Certificate Number</strong>: Official birth registration identifier
            </li>
            <li className="mb-1">
              <strong>Medical Record Number (MRN)</strong>: Facility-specific identifiers
            </li>
            <li className="mb-1">
              <strong>Insurance ID</strong>: Health insurance identifiers
            </li>
          </ul>

          <h3 className="text-xl text-muted mt-4 mb-2">Patient Data Elements</h3>
          <p className="mb-3">
            The Patient resource captures essential demographic and contact information:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li className="mb-1">Basic demographics (name, date of birth, gender)</li>
            <li className="mb-1">Contact information (address, phone numbers, email)</li>
            <li className="mb-1">Identifiers (national ID and other unique idetifiers)</li>
            <li className="mb-1">Location details (County, Sub-County, Ward)</li>
            {/* <li className="mb-1">System metadata (creation time, last updated)</li> */}
          </ul>

          <h2 className="text-2xl font-bold mb-3">Key Capabilities</h2>
          <p className="mb-3">The Patient resource allows healthcare facilities to:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <CCard className="border-left-primary shadow-sm h-full">
              <CCardBody>
                <h4 className="font-bold mb-2 text-[#176BB1] flex items-center">
                  <FaCircleCheck className="text-[#176BB1] mr-2" />
                  Create and Register
                </h4>
                <p>
                  On the Sandbox environment, register new patients in the HIE system with a unique
                  identifier
                </p>
              </CCardBody>
            </CCard>

            <CCard className="border-left-primary shadow-sm h-full">
              <CCardBody>
                <h4 className="font-bold mb-2 text-[#176BB1] flex items-center">
                  <FaCircleCheck className="text-[#176BB1] mr-2" />
                  Search and Retrieve
                </h4>
                <p>Find and access patient information using various identifiers</p>
              </CCardBody>
            </CCard>

            <CCard className="border-left-primary shadow-sm h-full">
              <CCardBody>
                <h4 className="font-bold mb-2 text-[#176BB1] flex items-center">
                  <FaCircleCheck className="text-[#176BB1] mr-2" />
                  Update Demographics
                </h4>
                <p>Maintain current patient contact and demographic information</p>
              </CCardBody>
            </CCard>

            <CCard className="border-left-primary shadow-sm h-full">
              <CCardBody>
                <h4 className="font-bold mb-2 text-[#176BB1] flex items-center">
                  <FaCircleCheck className="text-[#176BB1] mr-2" />
                  Validate Eligibility
                </h4>
                <p>Check patient insurance and program eligibility status</p>
              </CCardBody>
            </CCard>
          </div>

          <h3 className="text-xl text-muted mt-4 mb-2">Patient Management</h3>
          <p className="mb-3">
            Healthcare providers can manage comprehensive patient information including
            demographics, contact information, insurance details, and eligibility status through a
            unified API interface. This enables coordinated care across the healthcare network.
          </p>

          <h2 className="text-2xl font-bold mb-3">Patient Resource APIs</h2>
          <p className="mb-4">
            The following APIs are available for interacting with the Patient resource. All requests
            require JWT authentication.
            <span className="ml-2 inline-flex items-center text-sm">
              <cilLockLocked size="sm" className="mr-1 text-gray-500" />
              Requires JWT Authentication
            </span>
          </p>

          {/* Fetch Patient API */}
          <CCard className="mb-4 shadow-sm border-left-primary">
            <CCardHeader className="d-flex justify-content-between align-items-center bg-light">
              <div>
                <span className="badge bg-success text-white mr-2 p-2">GET</span>
                <span className="font-bold">Fetch Patient</span>
              </div>
              <CopyToClipboard text={fetchPatientCode} onCopy={handleCopy}>
                <button className="text-gray-500 hover:text-primary">
                  {copied ? <cilCheck size="sm" /> : <cilCopy size="sm" />}
                </button>
              </CopyToClipboard>
            </CCardHeader>
            <CCardBody>
              <p className="mb-3">
                Retrieves patient information using a unique identifiers or data elements specified
                above.
              </p>

              <h4 className="text-md font-bold mt-3 mb-2">Request</h4>
              <SyntaxHighlighter language="bash" style={atomOneDark} className="rounded text-sm">
                {fetchPatientCode}
              </SyntaxHighlighter>

              <h4 className="text-md font-bold mt-4 mb-2">Query Parameters</h4>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Parameter</th>
                      <th className="border p-2 text-left">Required</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">identification_type</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Type of identifier (e.g., National ID)</td>
                    </tr>
                    <tr>
                      <td className="border p-2">identification_number</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">The identifier value</td>
                    </tr>
                    <tr>
                      <td className="border p-2">agent</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Your organization identifier</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4 className="text-md font-bold mt-4 mb-2">Response</h4>
              <SyntaxHighlighter language="json" style={atomOneDark} className="rounded text-sm">
                {fetchPatientResponse}
              </SyntaxHighlighter>

              <h4 className="text-md font-bold mt-4 mb-2">Status Codes</h4>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Code</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">200 OK</td>
                      <td className="border p-2">Request successful</td>
                    </tr>
                    <tr>
                      <td className="border p-2">401 Unauthorized</td>
                      <td className="border p-2">Invalid credentials provided</td>
                    </tr>
                    <tr>
                      <td className="border p-2">404 Not Found</td>
                      <td className="border p-2">Patient not found</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CCardBody>
          </CCard>

          {/* Update Patient API */}
          <CCard className="mb-4 shadow-sm border-left-warning">
            <CCardHeader className="d-flex justify-content-between align-items-center bg-light">
              <div>
                <span className="badge bg-warning text-white mr-2 p-2">PUT</span>
                <span className="font-bold">Update Patient</span>
              </div>
              <CopyToClipboard text={updatePatientCode} onCopy={handleCopy}>
                <button className="text-gray-500 hover:text-primary">
                  {copied ? <cilCheck size="sm" /> : <cilCopy size="sm" />}
                </button>
              </CopyToClipboard>
            </CCardHeader>
            <CCardBody>
              <p className="mb-3">Updates patient information such as contact details.</p>

              <h4 className="text-md font-bold mt-3 mb-2">Request</h4>
              <SyntaxHighlighter language="bash" style={atomOneDark} className="rounded text-sm">
                {updatePatientCode}
              </SyntaxHighlighter>

              <h4 className="text-md font-bold mt-4 mb-2">Request Body</h4>
              <p className="mb-3">The following fields can be updated:</p>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Field</th>
                      <th className="border p-2 text-left">Required</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">id</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Patient CR ID</td>
                    </tr>
                    <tr>
                      <td className="border p-2">agent</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Your organization identifier</td>
                    </tr>
                    <tr>
                      <td className="border p-2">encrypted_pin</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Encrypted patient PIN</td>
                    </tr>
                    <tr>
                      <td className="border p-2">email</td>
                      <td className="border p-2">No</td>
                      <td className="border p-2">Patient email address</td>
                    </tr>
                    <tr>
                      <td className="border p-2">phone</td>
                      <td className="border p-2">No</td>
                      <td className="border p-2">Patient phone number</td>
                    </tr>
                    <tr>
                      <td className="border p-2">county</td>
                      <td className="border p-2">No</td>
                      <td className="border p-2">Patient county of residence</td>
                    </tr>
                    <tr>
                      <td className="border p-2">sub_county</td>
                      <td className="border p-2">No</td>
                      <td className="border p-2">Patient sub-county of residence</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4 className="text-md font-bold mt-4 mb-2">Status Codes</h4>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Code</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">200 OK</td>
                      <td className="border p-2">Update successful</td>
                    </tr>
                    <tr>
                      <td className="border p-2">400 Bad Request</td>
                      <td className="border p-2">Invalid request parameters</td>
                    </tr>
                    <tr>
                      <td className="border p-2">401 Unauthorized</td>
                      <td className="border p-2">Invalid credentials</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CCardBody>
          </CCard>

          {/* Eligibility Check API */}
          <CCard className="mb-4 shadow-sm border-left-success">
            <CCardHeader className="d-flex justify-content-between align-items-center bg-light">
              <div>
                <span className="badge bg-success text-white mr-2 p-2">GET</span>
                <span className="font-bold">Check Eligibility</span>
              </div>
              <CopyToClipboard text={eligibilityCheckCode} onCopy={handleCopy}>
                <button className="text-gray-500 hover:text-primary">
                  {copied ? <cilCheck size="sm" /> : <cilCopy size="sm" />}
                </button>
              </CopyToClipboard>
            </CCardHeader>
            <CCardBody>
              <p className="mb-3">
                Verifies a patient's eligibility for healthcare services or insurance coverage.
              </p>

              <h4 className="text-md font-bold mt-3 mb-2">Request</h4>
              <SyntaxHighlighter language="bash" style={atomOneDark} className="rounded text-sm">
                {eligibilityCheckCode}
              </SyntaxHighlighter>

              <h4 className="text-md font-bold mt-4 mb-2">Query Parameters</h4>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Parameter</th>
                      <th className="border p-2 text-left">Required</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">identification_type</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">Type of identifier (e.g., National ID)</td>
                    </tr>
                    <tr>
                      <td className="border p-2">identification_number</td>
                      <td className="border p-2">Yes</td>
                      <td className="border p-2">The identifier value</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4 className="text-md font-bold mt-4 mb-2">Response</h4>
              <SyntaxHighlighter language="json" style={atomOneDark} className="rounded text-sm">
                {eligibilityCheckResponse}
              </SyntaxHighlighter>

              <h4 className="text-md font-bold mt-4 mb-2">Status Codes</h4>
              <div className="overflow-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Code</th>
                      <th className="border p-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2">200 OK</td>
                      <td className="border p-2">Request successful</td>
                    </tr>
                    <tr>
                      <td className="border p-2">401 Unauthorized</td>
                      <td className="border p-2">Invalid credentials</td>
                    </tr>
                    <tr>
                      <td className="border p-2">404 Not Found</td>
                      <td className="border p-2">Patient not found</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CCardBody>
          </CCard>

          <h2 className="text-2xl font-bold mb-3">Common Use Cases</h2>
          <h3 className="text-xl text-muted m-0">Patient Search</h3>

          <p className="mb-3">
            Locate patients across the HIE network using one or more identifiers. This enables:
          </p>
          <ul className="list-disc pl-6 mb-3">
            <li className="mb-1">Preventing duplicate patient records</li>
            <li className="mb-1">Retrieving comprehensive patient history</li>
            <li className="mb-1">Coordinating care across multiple facilities</li>
          </ul>
          <div className="bg-gray-100 border-l-4 border-l-blue-500 p-3 rounded">
            <h4 className="font-bold mb-2">Implementation Example</h4>
            <p>
              Before creating a new patient record, query the HIE using available identifiers to
              check if the patient already exists in the system. This prevents duplicate records and
              ensures comprehensive care across facilities.
            </p>
          </div>

          <h3 className="text-xl text-muted m-0 mt-3">Patient Record Management</h3>

          <p className="mb-3">
            Healthcare providers can manage comprehensive patient information including:
          </p>
          <ul className="list-disc pl-6 mb-3">
            <li className="mb-1">Demographics (name, date of birth, gender, etc.)</li>
            <li className="mb-1">Contact information (address, phone numbers, email)</li>
            <li className="mb-1">Primary care provider</li>
            <li className="mb-1">Insurance details</li>
          </ul>
          <div className="bg-gray-100 border-l-4 border-l-blue-500 p-3 rounded">
            <h4 className="font-bold mb-2">Implementation Example</h4>
            <p>
              When patient contact information changes, use the Update Patient API to keep records
              current and accurate across the HIE network, ensuring care coordination and proper
              communication.
            </p>
          </div>

          <h3 className="text-xl text-muted m-0 mt-3">Eligibility Verification</h3>

          <p className="mb-3">
            Verify patient insurance coverage and eligibility status before providing services:
          </p>
          <ul className="list-disc pl-6 mb-3">
            <li className="mb-1">Confirm insurance coverage status</li>
            <li className="mb-1">Check NHIF coverage and transition status</li>
            <li className="mb-1">Identify potential coverage issues before service delivery</li>
          </ul>
          <div className="bg-gray-100 border-l-4 border-l-blue-500 p-3 rounded">
            <h4 className="font-bold mb-2">Implementation Example</h4>
            <p>
              At patient registration or before scheduling procedures, use the Eligibility Check API
              to verify coverage status. This allows for proactive financial counseling and prevents
              surprise billing issues.
            </p>
          </div>

          <h2 className="text-2xl font-bold mt-3 mb-3">Best Practices</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Search Before Creating</h4>
                    <p>
                      Always check for existing patient records using available identifiers before
                      creating new ones to prevent duplicates.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>

            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Validate Patient Identity</h4>
                    <p>
                      Use multiple identifiers when possible to ensure accurate patient matching and
                      reduce the risk of errors.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>

            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Update Information Promptly</h4>
                    <p>
                      Keep patient contact information and demographics current to ensure accurate
                      communication and care coordination.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>

            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Check Eligibility Regularly</h4>
                    <p>
                      Verify patient eligibility status before each service to prevent billing
                      issues and ensure coverage.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>

            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Handle Sensitive Data Securely</h4>
                    <p>
                      Always follow data privacy regulations and implement proper security measures
                      when handling patient information.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>

            <CCard className="shadow-sm h-full">
              <CCardBody>
                <div className="flex items-start">
                  <div className="rounded-full bg-success text-white w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="font-bold text-lg">✓</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">Document Data Sources</h4>
                    <p>
                      Track and document the origin of patient information and any modifications
                      made to maintain data integrity.
                    </p>
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </div>
        </CTabContent>
      </CCardBody>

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
    </div>
  )
}
export default PatientResourcePage
