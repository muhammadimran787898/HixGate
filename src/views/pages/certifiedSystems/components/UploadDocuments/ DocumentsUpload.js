import React, { useState, useRef, useEffect } from 'react'

import { CButton, CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody } from '@coreui/react'
import { CloudDownload, Plus } from 'lucide-react'
import UploadedDocument from './UploadedDocument'
import UploadDocumentModal from '../../UploadDocumentModal'
import useFileUpload from '@src/hooks/useFileUpload'
import dayjs from 'dayjs'

import { toastNotification } from '@src/utils/ToastNotifications'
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
    <div className=" max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h3 className="text-xl font-semibold">Documents Upload (eKYC)</h3>
          <p className="text-gray-600">
            Upload the required documents to complete your eKYC verification for certification.
          </p>
        </div>

        <CButton
          onClick={() => {
            window.open('/path-to-template/template.pdf', '_blank')
          }}
          className="h-11 px-4  bg-white rounded-lg shadow border border-[#cfd4dc] justify-center items-center gap-3 inline-flex"
        >
          <div className="flex gap-2 w-full relative py-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M11.5 13.342v-7.28q-1.88.08-3.19 1.635T7 11h-.5q-1.45 0-2.475 1.025T3 14.5t1.025 2.475T6.5 18h12q1.05 0 1.775-.725T21 15.5t-.725-1.775T18.5 13H17v-2q0-1.239-.55-2.276T15 7V5.81q1.408.779 2.204 2.174T18 11v1h.616q1.436.046 2.41 1.055T22 15.5q0 1.471-1.014 2.486Q19.97 19 18.5 19h-12q-1.871 0-3.185-1.306Q2 16.39 2 14.517q0-1.719 1.175-3.051t2.921-1.431q.252-1.858 1.865-3.416T11.5 5.062q.402 0 .701.299t.299.7v7.281l1.708-1.701q.14-.141.341-.15t.367.155q.159.16.159.354t-.16.354l-2.35 2.35q-.242.242-.565.242t-.565-.242l-2.35-2.35q-.14-.14-.153-.341t.153-.367q.16-.16.35-.162q.192-.003.357.156zm.5-1.811"
              />
            </svg>
            <div className="text-[#344053] text-base font-semibold  leading-normal">
              Download Template
            </div>
          </div>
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
        <CButton
          color=""
          className="flex items-center text-white bg-[#176BB1] hover:bg-[#176BB1]"
          onClick={handleOpenModal}
        >
          <Plus className="w-3 h-3 mr-2" />
          Add Document
        </CButton>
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
            {uploadedDocuments.map((doc) => (
              <UploadedDocument
                key={doc.systemType}
                doc={doc}
                onDownload={handleDownload}
                onDelete={handleDelete}
                onRetry={handleRetry}
                onCancel={handleCancelUpload}
              />
            ))}
          </CTableBody>
        </CTable>
      </div>

      <UploadDocumentModal
        visible={modalVisible}
        onClose={handleCloseModal}
        availableSystems={availableSystems}
        onUpload={handleAddDocument}
      />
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
          onClick={handleProceed}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Next
        </CButton>
      </div>
    </div>
  )
}

export default DocumentsUpload
