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
  // console.log(settings)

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
    <div className="mx-4">
      <CCardTitle>
        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4">
          <h2 className="text-xl font-semibold text-gray-800">Explore HIE APIs</h2>
          <div className="flex flex-wrap gap-3 justify-center md:justify-end">
            <a
              href="boarding-pass"
              className="rounded-md px-4 py-2 text-[#176bb1] border border-[#176bb1] hover:bg-[#0f4570] hover:text-white transition-colors duration-200 text-sm font-medium"
            >
              Create Test Boarding Pass
            </a>
            <S3FileDownloader
              apiDocumentationUrl={`${ENDPOINTS.API_DOCUMENTATION_URL}/${settings.postman_collection_url}`}
              fileName="Kenya_Digital_Superhighway_Postman_Collection.json"
              className="rounded-md px-4 py-2 bg-[#176bb1] text-white hover:bg-[#0f4570] transition-colors duration-200 text-sm font-medium"
            />
          </div>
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
