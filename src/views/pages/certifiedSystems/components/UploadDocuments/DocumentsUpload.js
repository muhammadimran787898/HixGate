import React, { useState, useRef, useEffect } from 'react'

import { CButton, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody } from '@coreui/react'
import { CloudDownload, Plus } from 'lucide-react'
import UploadedDocument from './UploadedDocument'
import UploadDocumentModal from '../../UploadDocumentModal'
import useFileUpload from '@src/hooks/useFileUpload'
import dayjs from 'dayjs'

import { toastNotification } from '@src/utils/ToastNotifications'
import { cilCloudDownload } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
const DocumentsUpload = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const [modalVisible, setModalVisible] = useState(false)
  const [uploadedDocuments, setUploadedDocuments] = useState([])
  const { uploadFile, deleteFile } = useFileUpload()

  const uploadTimers = useRef({})

  const requiredDocuments = ['System Architecture*', 'Data Flow Diagrams*', 'Security Protocols*']

  const computeAvailableSystems = () => {
    const uploadedSystemTypes = uploadedDocuments.map((doc) => doc.systemType)
    return requiredDocuments
      .map((doc) => doc.replace('*', '').trim())
      .filter((system) => !uploadedSystemTypes.includes(system))
  }

  const availableSystems = computeAvailableSystems()

  const handleOpenModal = () => {
    setModalVisible(true)
  }

  const handleCloseModal = () => {
    setModalVisible(false)
  }

  const handleAddDocument = async (systemType, file) => {
    const existingDoc = uploadedDocuments.find((doc) => doc.systemType === systemType)
    if (existingDoc) {
      toastNotification(`A document for "${systemType}" has already been uploaded.`, 'warning')
      return
    }

    const newDoc = {
      systemType,
      documentType: systemType,
      fileName: file.name,
      fileUrl: '',
      status: 'uploading',
      progress: 0,
      timestamp: new Date(),
      file,
    }

    setUploadedDocuments((prevDocs) => [...prevDocs, newDoc])

    uploadTimers.current[systemType] = setInterval(() => {
      setUploadedDocuments((prevDocs) =>
        prevDocs.map((doc) =>
          doc.systemType === systemType
            ? { ...doc, progress: Math.min(doc.progress + 5, 50) }
            : doc,
        ),
      )
    }, 100)

    try {
      const uploadedFile = await uploadFile('ekyc', systemType, file, (progress) => {})

      clearInterval(uploadTimers.current[systemType])
      delete uploadTimers.current[systemType]

      uploadTimers.current[systemType] = setInterval(() => {
        setUploadedDocuments((prevDocs) =>
          prevDocs.map((doc) =>
            doc.systemType === systemType
              ? { ...doc, progress: Math.min(doc.progress + 5, 100) }
              : doc,
          ),
        )
      }, 100)

      setTimeout(() => {
        clearInterval(uploadTimers.current[systemType])
        delete uploadTimers.current[systemType]
        setUploadedDocuments((prevDocs) =>
          prevDocs.map((doc) =>
            doc.systemType === systemType
              ? { ...doc, status: 'success', fileUrl: uploadedFile.fileUrl, progress: 100 }
              : doc,
          ),
        )
        toastNotification(`"${file.name}" uploaded successfully.`, 'success')
      }, 500)
    } catch (error) {
      clearInterval(uploadTimers.current[systemType])
      delete uploadTimers.current[systemType]
      setUploadedDocuments((prevDocs) =>
        prevDocs.map((doc) =>
          doc.systemType === systemType
            ? { ...doc, status: 'failed', progress: 0, error: error.message }
            : doc,
        ),
      )
      toastNotification(`Failed to upload "${file.name}".`, 'error')
    }
  }

  const handleDownload = (fileUrl) => {
    window.open(fileUrl, '_blank')
  }

  const handleDelete = async (systemType) => {
    try {
      const docToDelete = uploadedDocuments.find((doc) => doc.systemType === systemType)
      if (!docToDelete) return

      await deleteFile(docToDelete.fileName)

      setUploadedDocuments((prevDocs) => prevDocs.filter((doc) => doc.systemType !== systemType))
      toastNotification(`"${docToDelete.fileName}" deleted successfully.`, 'success')
    } catch (error) {
      console.error(error)
      toastNotification('Failed to delete the document.', 'error')
    }
  }

  const handleRetry = async (systemType) => {
    const docToRetry = uploadedDocuments.find((doc) => doc.systemType === systemType)
    if (!docToRetry) return

    const file = docToRetry.file
    if (!file) {
      toastNotification('File not found for retry.', 'error')
      return
    }

    setUploadedDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.systemType === systemType
          ? { ...doc, status: 'uploading', progress: 0, error: null }
          : doc,
      ),
    )

    handleAddDocument(systemType, file)
  }

  const handleCancelUpload = (systemType) => {
    if (uploadTimers.current[systemType]) {
      clearInterval(uploadTimers.current[systemType])
      delete uploadTimers.current[systemType]
    }

    setUploadedDocuments((prevDocs) => prevDocs.filter((doc) => doc.systemType !== systemType))
    toastNotification(`Upload for "${systemType}" has been canceled.`, 'info')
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
          {requiredDocuments.map((doc, index) => (
            <li key={index} className="text-gray-700">
              {doc}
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
              <CTableHeaderCell>Status</CTableHeaderCell>
              <CTableHeaderCell>Actions</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {uploadedDocuments.length > 0 ? (
              uploadedDocuments.map((doc) => (
                <UploadedDocument
                  key={doc.systemType}
                  doc={doc}
                  onDownload={handleDownload}
                  onDelete={handleDelete}
                  onRetry={handleRetry}
                  onCancel={handleCancelUpload}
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

      <div className="flex justify-between overflow-hidden  self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
        <CButton
          color="primary w-auto"
          className="px-4"
          onClick={() => setCurrentStep(currentStep - 1)}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Back
        </CButton>
        <CButton
          color="primary w-auto"
          className="px-4"
          onClick={null}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Finish
        </CButton>
      </div>

      <UploadDocumentModal
        visible={modalVisible}
        onClose={handleCloseModal}
        availableSystems={availableSystems}
        onUpload={handleAddDocument}
      />
    </div>
  )
}

export default DocumentsUpload
