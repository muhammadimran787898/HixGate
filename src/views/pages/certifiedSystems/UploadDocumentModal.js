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
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilX, cilWarning } from '@coreui/icons'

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

const UploadDocumentModal = ({ visible, onClose, availableSystems, onUpload }) => {
  const [selectedSystem, setSelectedSystem] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!visible) {
      setSelectedSystem('')
      setSelectedFile(null)
      setError(null)
    }
  }, [visible])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedSystem) {
      setError('Please select a system.')
      toastNotification('Please select a system.', 'error')
      return
    }

    if (!selectedFile) {
      setError('Please select a file to upload.')
      toastNotification('Please select a file to upload.', 'error')
      return
    }

    if (onUpload) {
      onUpload(selectedSystem, selectedFile)
    }

    onClose()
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
        <form id="uploadForm" onSubmit={handleSubmit}>
          <div className="mb-4">
            <CFormLabel htmlFor="systemSelect">Select System</CFormLabel>
            <CFormSelect
              id="systemSelect"
              value={selectedSystem}
              onChange={(e) => setSelectedSystem(e.target.value)}
              disabled={availableSystems.length === 0}
              required
            >
              <option value="">-- Select System --</option>
              {availableSystems.map((system) => (
                <option key={system} value={system}>
                  {system}
                </option>
              ))}
            </CFormSelect>
          </div>

          <div className="mb-4">
            <CFormLabel>Upload File</CFormLabel>
            <FileUpload
              onFileSelected={handleFileSelected}
              accept="*/*"
              multiple={false}
              label="Select File"
              description="PDF, SVG, PNG, JPG or GIF (max. 800x400px)"
            />
          </div>

          {selectedFile && (
            <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200">
              {getFileIcon(selectedFile.name)}
              <div className="ml-4">
                <div className="text-sm font-medium text-slate-700">{selectedFile.name}</div>
                <div className="text-xs text-slate-600">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 text-red-600 flex items-center">
              <CIcon icon={cilWarning} className="mr-2" />
              <span>{error}</span>
            </div>
          )}
        </form>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancel
        </CButton>

        <div className="text-center">
          <CButton
            color="primary"
            style={{ backgroundColor: '#176BB1', border: '0px' }}
            type="submit"
            form="uploadForm"
            disabled={!selectedSystem || !selectedFile}
          >
            Submit
          </CButton>
        </div>
      </CModalFooter>
    </CModal>
  )
}

export default UploadDocumentModal
