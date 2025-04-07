import React, { useState, useEffect } from 'react'
import {
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormLabel,
  CFormSelect,
  CFormInput,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'

import FileUpload from '@src/components/commons/FileUpload1'
import { toastNotification } from '@src/utils/ToastNotifications'

import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileAlt } from 'react-icons/fa'

const getFileIcon = (fileName) => {
  if (!fileName) {
    return <FaFileAlt size={40} className="w-10 h-10 object-contain" color="#7f8c8d" />
  }
  const ext = fileName.split('.').pop().toLowerCase()
  switch (ext) {
    case 'pdf':
      return <FaFilePdf size={40} className="w-10 h-10 object-contain" color="#e74c3c" />
    case 'doc':
    case 'docx':
      return <FaFileWord size={40} className="w-10 h-10 object-contain" color="#2980b9" />
    case 'ppt':
    case 'pptx':
      return <FaFilePowerpoint size={40} className="w-10 h-10 object-contain" color="#d35400" />
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'svg':
      return <FaFileImage size={40} className="w-10 h-10 object-contain" color="#16a085" />
    default:
      return <FaFileAlt size={40} className="w-10 h-10 object-contain" color="#7f8c8d" />
  }
}

const UploadDocumentModal = ({ visible, onClose, availableDocumentTypes, onUpload }) => {
  const [selectedDocumentType, setSelectedDocumentType] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [description, setDescription] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!visible) {
      setSelectedDocumentType('')
      setSelectedFile(null)
      setDescription('')
      setError(null)
    }
  }, [visible])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedDocumentType) {
      setError('Please select a document type.')
      toastNotification('Please select a document type.', 'error')
      return
    }

    if (!selectedFile) {
      setError('Please select a file to upload.')
      toastNotification('Please select a file to upload.', 'error')
      return
    }

    if (selectedDocumentType === 'Other' && !description.trim()) {
      setError('Please enter a description for Other type.')
      toastNotification('Please enter a description for Other type.', 'error')
      return
    }

    if (onUpload) {
      onUpload(selectedDocumentType, selectedFile, description)
    }

    onClose()
  }
  const isSubmitDisabled = () => {
    // If no document type or no file, disable
    if (!selectedDocumentType || !selectedFile) return true
    // If "Other" type selected, description must be entered
    if (selectedDocumentType === 'Other' && !description.trim()) return true
    return false
  }

  const handleFileSelected = (file) => {
    setSelectedFile(file)
    setError(null)
  }

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>Upload Documentation</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <div className="mb-4">
          <CFormLabel htmlFor="documentTypeSelect">Select Document Type</CFormLabel>
          <span className="text-red-500">*</span>
          <CFormSelect
            id="documentTypeSelect"
            value={selectedDocumentType}
            onChange={(e) => setSelectedDocumentType(e.target.value)}
            required
          >
            <option value="">-- Select Document Type --</option>
            {availableDocumentTypes?.map((docType) => (
              <option key={docType} value={docType}>
                {docType}
              </option>
            ))}
            <option value="Other">Other</option>
          </CFormSelect>
        </div>

        <div className="mb-4">
          <CFormLabel>Upload File</CFormLabel>
          <span className="text-red-500">*</span>
          <FileUpload
            onFileSelected={handleFileSelected}
            accept="*/*"
            multiple={false}
            label="Select File"
            description="PDF, SVG, PNG, JPG, or GIF (max. 800x400px)"
          />
        </div>

        {selectedFile && (
          <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200 mb-4">
            {getFileIcon(selectedFile.name)}
            <div className="ml-4">
              <div className="text-sm font-medium text-slate-700">{selectedFile.name}</div>
              <div className="text-xs text-slate-600">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </div>
            </div>
          </div>
        )}

        <div className="mb-4">
          <CFormLabel htmlFor="descriptionInput">
            Description{' '}
            {selectedDocumentType === 'Other' && <span className="text-red-500">*</span>}
          </CFormLabel>
          <CFormInput
            type="text"
            id="descriptionInput"
            placeholder={
              selectedDocumentType === 'Other'
                ? 'Enter a brief description of the document'
                : 'Optional description'
            }
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && (
          <div className="mt-4 text-red-600 flex items-center">
            <CIcon icon={cilWarning} className="mr-2" />
            <span>{error}</span>
          </div>
        )}
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancel
        </CButton>

        <div className="text-center">
          <CButton
            color="primary"
            style={{ backgroundColor: '#176BB1', border: '0px' }}
            onClick={handleSubmit}
            disabled={isSubmitDisabled()}
          >
            Submit
          </CButton>
        </div>
      </CModalFooter>
    </CModal>
  )
}

export default UploadDocumentModal
