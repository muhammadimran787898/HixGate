import React from 'react'
import { CCard, CCardBody, CCardHeader, CCol, CRow, CButton } from '@coreui/react'
// import { CiBuildingSkyscraper, CiShield, CiCircleCheck, CiRocket } from 'react-icons/ci'
import {
  cilDescription,
  cilSpreadsheet,
  cilApps,
  cilSettings,
  cilContact,
  cilShieldAlt,
  cilChart,
  cilCheck,
  cilClock,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { getCookie } from '@src/components/Cookies'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const Dashboard = () => {
  // Dummy data (replace with actual data from your backend)
  const stats = {
    organizations: 150,
    certifiedSystems: 1230,
    pendingRequests: 45,
    authorizedRequests: 890,
  }

  const iconStyles = {
    // color: '#176BB1',
    color: '#ffffff',
  }

  // system and developer certification
  // dropdown system
  // verification exercise - systems registered in castle backend and approved
  // myHMIS in not listed here
  // remember to register yourself as a system owner (compliance vetting for system)
  // MTRH -
  // form should be editable
  // change to not required
  // purpose of DHA also to include the developer portal
  // documentation
  return (
    <div className="px-4 max-h-screen">
      {/* Analytics Section */}
      <CRow>
        {[
          {
            title: 'Onboarded Organizations',
            value: stats.organizations,
            icon: cilChart,
            color: 'bg-[#176BB1]',
          },
          {
            title: 'Certified Systems',
            value: stats.certifiedSystems,
            icon: cilCheck,
            color: 'bg-green-500',
          },
          {
            title: 'Pending Requests',
            value: stats.pendingRequests,
            icon: cilClock,
            color: 'bg-yellow-500',
          },
          {
            title: 'Authorized Requests',
            value: stats.authorizedRequests,
            icon: cilShieldAlt,
            color: 'bg-purple-500',
          },
        ].map((item, index) => (
          <CCol sm={6} lg={3} key={index}>
            <CCard className="mb-4 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CCardBody className="p-0 d-flex align-items-center">
                <div
                  className={`${item.color} p-4 d-flex align-items-center justify-content-center`}
                  style={{ width: '90px', height: '90px' }}
                >
                  <CIcon icon={item.icon} customClassName="nav-icon text-white" size="xl" />
                </div>
                <div className="ml-4 flex-grow">
                  <div className="text-3xl font-bold mb-1">{item.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{item.title}</div>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>

      {/* Get Started Section */}
      <CCard className="mt-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CCardHeader className="bg-[#176BB1] text-[#176BB1]">
          <h2 className="text-xl font-semibold">Get Started</h2>
        </CCardHeader>
        <CCardBody className="p-6">
          <div className="flex items-center mb-4">
            {/* <CiRocket className="text-[#176BB1] mr-3" size={30} /> */}
            <h3 className="text-lg font-semibold">Quick Start Guide</h3>
          </div>
          <p className="mb-4">
            Welcome to your developer dashboard! Follow these steps to get started with our
            platform:
          </p>
          <ol className="list-decimal pl-6 mb-4">
            <li className="mb-2">Set up your organization profile</li>
            <li className="mb-2">Create your first system</li>
            <li className="mb-2">Request credentials for your system</li>
            <li className="mb-2">Start integrating with our APIs</li>
          </ol>
          <CButton
            color="primary"
            className="mt-2 bg-[#176BB1] items-center text-center hover:bg-[#0e4d80] transition-colors duration-300"
            href="/boarding-pass-applications"
            style={{ backgroundColor: '#176BB1' }}
          >
            Get Started
          </CButton>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default Dashboard
