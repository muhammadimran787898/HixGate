import React from 'react'
import _nav from '../../../_nav'
import {
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CTab,
  CTabContent,
  CTabList,
  CTabs,
} from '@coreui/react'
import APIAccessRequest from '../../../components/APIAccessRequest'
import AuthorizedAPIs from '../../../components/AuthorizedAPIs'
const BoardingPass = () => {
  return (
    <CCol xs={15} className="m-auto">
      <CCard className="mb-4">
        <CCardHeader>
          <strong>API Access Details</strong>
        </CCardHeader>
        <CCardBody>
          <p className="text-body-secondary small">
            You can make requests for API authorizations here. You can also view the list of all the
            authorizations given to you for different applicaions, products and sub-entities.
          </p>
          <CTabs activeItemKey={2}>
            <CTabList variant="underline-border">
              <CTab aria-controls="api-request-tab" itemKey={1}>
                API Access Request
              </CTab>
              <CTab aria-controls="authorizations-tab" itemKey={2}>
                Authorized APIs
              </CTab>
            </CTabList>
            <CTabContent>
              {/* -----------------------   APIs Access Data ------------------------ */}
              <APIAccessRequest />

              {/* -----------------------   APIs Authorized ------------------------ */}
              <AuthorizedAPIs />
              {/* -----------------------   END ------------------------ */}
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>
    </CCol>
  )
}

export default BoardingPass
{
  /* flex lg:flex-nowrap flex-wrap justify-center m-auto */
}
