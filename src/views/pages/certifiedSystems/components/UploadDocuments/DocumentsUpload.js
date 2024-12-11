import React, { useState, useRef, useEffect } from 'react'
import { CButton, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody } from '@coreui/react'
import { Plus } from 'lucide-react'
import UploadedDocument from './UploadedDocument'
import UploadDocumentModal from '../../UploadDocumentModal'
import { toastNotification } from '@src/utils/ToastNotifications'
import { cilCloudDownload } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { useFormContext } from 'react-hook-form'

const DocumentsUpload = ({ uploadedDocuments, setUploadedDocuments }) => {
  const [modalVisible, setModalVisible] = useState(false)
  const { setValue } = useFormContext()

  const uploadTimers = useRef({})

  const requiredDocuments = ['System Architecture', 'Data Flow Diagrams', 'Security Protocols']

  const fieldMap = {
    'System Architecture': 'system_architecture',
    'Data Flow Diagrams': 'data_flow_diagrams',
    'Security Protocols': 'security_protocols',
    // 'Other' will not be mapped to a single field since multiple entries are allowed
  }

  const computeAvailableDocumentTypes = () => {
    const uploadedMainTypes = uploadedDocuments
      .filter((doc) => requiredDocuments.includes(doc.document_type))
      .map((doc) => doc.document_type)
    return requiredDocuments.filter((docType) => !uploadedMainTypes.includes(docType))
  }

  const availableDocumentTypes = computeAvailableDocumentTypes()

  const handleOpenModal = () => {
    setModalVisible(true)
  }

  const handleCloseModal = () => {
    setModalVisible(false)
  }

  const simulateUploadProgress = (documentType, docIndex) => {
    uploadTimers.current[`${documentType}-${docIndex}`] = setInterval(() => {
      setUploadedDocuments((prevDocs) =>
        prevDocs.map((doc, index) =>
          index === docIndex ? { ...doc, progress: Math.min(doc.progress + 5, 50) } : doc,
        ),
      )
    }, 100)

    setTimeout(() => {
      clearInterval(uploadTimers.current[`${documentType}-${docIndex}`])
      delete uploadTimers.current[`${documentType}-${docIndex}`]

      // Simulate going from 50% to 100%
      uploadTimers.current[`${documentType}-${docIndex}`] = setInterval(() => {
        setUploadedDocuments((prevDocs) =>
          prevDocs.map((doc, index) =>
            index === docIndex ? { ...doc, progress: Math.min(doc.progress + 5, 100) } : doc,
          ),
        )
      }, 100)

      setTimeout(() => {
        clearInterval(uploadTimers.current[`${documentType}-${docIndex}`])
        delete uploadTimers.current[`${documentType}-${docIndex}`]

        setUploadedDocuments((prevDocs) =>
          prevDocs.map((doc, index) =>
            index === docIndex ? { ...doc, status: 'success', progress: 100 } : doc,
          ),
        )
        toastNotification(
          `Document for "${documentType}" simulated as uploaded (locally).`,
          'success',
        )
      }, 500)
    }, 1000)
  }

  const handleAddDocument = (documentType, file, description) => {
    if (requiredDocuments.includes(documentType)) {
      const existingDoc = uploadedDocuments.find((doc) => doc.document_type === documentType)
      if (existingDoc) {
        toastNotification(`A document for "${documentType}" has already been uploaded.`, 'warning')
        return
      }
    }

    const newDoc = {
      document_name: file.name,
      document_type: documentType,
      description: description,
      file_url: '',
      status: 'uploading',
      progress: 0,
      timestamp: new Date(),
      file,
    }

    setUploadedDocuments((prevDocs) => {
      const updated = [...prevDocs, newDoc]
      return updated
    })

    if (requiredDocuments.includes(documentType)) {
      const fieldName = fieldMap[documentType]
      setValue(fieldName, file)
    }

    const docIndex = uploadedDocuments.length
    simulateUploadProgress(documentType, docIndex)
  }

  const handleDownload = (fileUrl) => {
    if (!fileUrl) {
      toastNotification('File not available for download yet.', 'info')
      return
    }
    window.open(fileUrl, '_blank')
  }

  const handleDelete = (documentType, docIndex) => {
    if (requiredDocuments.includes(documentType)) {
      const fieldName = fieldMap[documentType]
      setValue(fieldName, '')
    }

    if (uploadTimers.current[`${documentType}-${docIndex}`]) {
      clearInterval(uploadTimers.current[`${documentType}-${docIndex}`])
      delete uploadTimers.current[`${documentType}-${docIndex}`]
    }

    setUploadedDocuments((prevDocs) => {
      const updated = prevDocs.filter((_, index) => index !== docIndex)
      return updated
    })

    toastNotification(`"${documentType}" document removed.`, 'success')
  }

  const handleRetry = (documentType, docIndex) => {
    toastNotification('Retry not applicable now. Actual upload happens at Finish.', 'info')
  }

  const handleCancelUpload = (documentType, docIndex) => {
    if (uploadTimers.current[`${documentType}-${docIndex}`]) {
      clearInterval(uploadTimers.current[`${documentType}-${docIndex}`])
      delete uploadTimers.current[`${documentType}-${docIndex}`]
    }

    setUploadedDocuments((prevDocs) => {
      const updated = prevDocs.filter((_, index) => index !== docIndex)
      return updated
    })

    if (requiredDocuments.includes(documentType)) {
      const fieldName = fieldMap[documentType]
      setValue(fieldName, '')
    }

    toastNotification(`Upload for "${documentType}" has been canceled.`, 'info')
  }

  useEffect(() => {
    return () => {
      Object.values(uploadTimers.current).forEach((timerId) => clearInterval(timerId))
    }
  }, [])

  return (
    <div className="p-4 ">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h3 className="text-xl font-semibold">Documents Upload (eKYC)</h3>
          <p className="text-gray-600">
            Upload the required documents to complete your eKYC verification for certification.
          </p>
        </div>
        <CButton
          className="flex items-center bg-transparent border-gray-400 hover:border-gray-400 rounded"
          onClick={() => {
            window.open('/path-to-template/template.pdf', '_blank')
          }}
        >
          <CIcon icon={cilCloudDownload} size="sm" className="mr-1" />
          Download Template
        </CButton>
      </div>

      <div className="bg-gray-100 p-4 rounded-md">
        <h4 className="font-semibold mb-2">Required Documents</h4>
        <ol className="list-decimal list-inside space-y-1">
          {requiredDocuments.map((docType, index) => (
            <li key={index} className="text-gray-700">
              {docType} {`(One required)`}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex justify-end mt-4">
        <div className="text-center">
          <CButton
            color="primary"
            onClick={handleOpenModal}
            className="flex items-center"
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            <Plus className="mr-2" /> Add Document
          </CButton>
        </div>
      </div>

      <div className="mt-6">
        <CTable hover responsive>
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell>Document Type</CTableHeaderCell>
              <CTableHeaderCell>Description</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>
              <CTableHeaderCell>Actions</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {uploadedDocuments.length > 0 ? (
              uploadedDocuments.map((doc, index) => (
                <UploadedDocument
                  key={`${doc.document_type}-${index}`}
                  doc={doc}
                  onDownload={handleDownload}
                  onDelete={() => handleDelete(doc.document_type, index)}
                  onRetry={() => handleRetry(doc.document_type, index)}
                  onCancel={() => handleCancelUpload(doc.document_type, index)}
                />
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-gray-500 py-4">
                  No Documents Uploaded
                </td>
              </tr>
            )}
          </CTableBody>
        </CTable>
      </div>

      <UploadDocumentModal
        visible={modalVisible}
        onClose={handleCloseModal}
        availableDocumentTypes={availableDocumentTypes}
        onUpload={handleAddDocument}
      />
    </div>
  )
}

export default DocumentsUpload
