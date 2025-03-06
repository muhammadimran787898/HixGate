import React, { useState } from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CTooltip } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilInfo } from '@coreui/icons'

const ImageModal = ({ title, imageSrc, description }) => {
  const [visible, setVisible] = useState(false)

  return (
    <>
      {/* Tooltip Trigger (Clickable "i" Icon) */}
      <CTooltip content="Click to view image">
        <span
          className="ms-2 text-primary"
          style={{ cursor: 'pointer' }}
          onClick={() => setVisible(true)}
        >
          <CIcon icon={cilInfo} size="lg" />
        </span>
      </CTooltip>

      {/* Modal */}
      <CModal
        visible={visible}
        onClose={() => setVisible(false)}
        // fullscreen
        size="xl" // Makes the modal larger
        alignment="center"
        className="custom-modal"
      >
        <CModalHeader closeButton>
          <CModalTitle>{title}</CModalTitle>
        </CModalHeader>
        <CModalBody className="d-flex flex-column align-items-center">
          <img
            src={imageSrc}
            alt={title}
            className="img-fluid border rounded"
            style={{ width: '100%', height: 'auto' }} // Adjust image size
          />
          <div className="mt-3 text-sm text-gray-600 text-center">{description}</div>
        </CModalBody>
      </CModal>
    </>
  )
}

export default ImageModal
