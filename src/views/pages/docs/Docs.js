import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'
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

import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"

const Docs = () => {
  const [activeKey, setActiveKey] = useState(1)
  const navigate = useNavigate()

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

  const apidocumentationurl = "/swagger.json"
  const postmanCollection = "/Kenya_Digital_Superhighway_postman_collection.json"


  return (
    <CContainer className="mt-1 mb-5">
      <div className="flex items-between mb-5">
        <h1 className="mb-2 text-[#176BB1]">Developer Portal Guide</h1>
      </div>
      <CCard>
        <CCardBody>
          <CNav variant="tabs" role="tablist">
            <CNavItem>
              <CNavLink
                active={activeKey === 1}
                onClick={() => setActiveKey(1)}
                style={{ color: activeKey === 1 ? '#176BB1' : 'black' }}
              >
                <CIcon icon={cilBook} className="me-2" />
                API Docs
              </CNavLink>
            </CNavItem>
          </CNav>
          <CTabContent>
            <CTabPane role="tabpanel" aria-labelledby="tokens-tab" visible={activeKey === 1}>
              {/* <h2 className="mt-4">API Docs</h2> */}
              <CRow className="mt-4">
                <CCol>
                  <div>
                    <div>
                      <CCardTitle>
                        <div className='flex justify-between'>
                          <span> API Documentation</span>
                          <div>
                            <a href="boarding-pass-applications" className='rounded-full px-4 me-4 py-2 my-2 text-[#176bb1] border-1 border-[#176bb1] hover:bg-[#0f4570] hover:text-white'>Create Test Boarding Pass</a>
                            <a href={postmanCollection} download className='rounded-full px-4 me-4 py-2 my-2 text-white bg-[#0f4570] hover:bg-[#01345e]'>Download Postman</a>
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
                        <div className='h-full overflow-auto'>
                          <SwaggerUI url={apidocumentationurl} />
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
export default Docs
