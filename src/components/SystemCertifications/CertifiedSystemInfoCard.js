import React from 'react'
import { CCard, CCardBody, CCardTitle, CCardText, CButton, CBadge } from '@coreui/react'

const SystemInfoCard = ({ systemName, systemVersion, vendorName, isCertified, onViewMore }) => {
  return (
    <CCard className="mb-3">
      <CCardBody>
        <CCardTitle>{systemName}</CCardTitle>
        <CCardText>
          <strong>Version:</strong> {systemVersion}
          <br />
          <strong>Vendor:</strong> {vendorName}
          <br />
          <strong>Status:</strong>{' '}
          <CBadge color={isCertified ? 'success' : 'warning'}>
            {isCertified ? 'Certified' : 'Not Certified'}
          </CBadge>
        </CCardText>
        <CButton color="primary" onClick={onViewMore} style={{ backgroundColor: '#176BB1' }}>
          View More
        </CButton>
      </CCardBody>
    </CCard>
  )
}

export default SystemInfoCard
