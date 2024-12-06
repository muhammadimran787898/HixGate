import React, { useState, useEffect, useRef } from 'react'
import { CButton, CBadge, CFormInput, CFormLabel } from '@coreui/react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import ClockSvgIcon from '../../../assets/images/clock.svg'
import { ArrowDownToLine, Edit, Link, Phone, RotateCw, Trash2 } from 'lucide-react'
import UploadDocumentModal from './UploadDocumentModal'
import useFileUpload from '@src/hooks/useFileUpload'
import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileAlt } from 'react-icons/fa'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import CertificationFeedback from './FeedBack/CertificationFeedback'

const LabelInput = ({ label, children }) => {
  return (
    <div className="flex flex-col md:flex-row items-start mb-4">
      <CFormLabel className="w-full md:w-1/3 text-left mb-2 md:mb-0 font-bold">{label}</CFormLabel>
      <div className="w-full md:w-2/3">{children}</div>
    </div>
  )
}

const InputWithIcon = ({ icon: IconComponent, ...props }) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <IconComponent className="w-5 h-5 text-gray-400" />
      </div>
      <CFormInput className="pl-10" {...props} />
    </div>
  )
}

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

const ViewCertification = () => {
  const [systemName, setSystemName] = useState('')
  const [systemSource, setSystemSource] = useState('')
  const [vendorName, setVendorName] = useState('')
  const [vendorContact, setVendorContact] = useState('')
  const [systemImage, setSystemImage] = useState(null)
  const [phone, setPhone] = useState('')
  const [website, setWebsite] = useState('')
  const [documents, setDocuments] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [uploads, setUploads] = useState({})

  const allSystems = ['System A', 'System B']
  const uploadedSystems = documents.map((doc) => doc.system)
  const availableSystems = allSystems.filter((system) => !uploadedSystems.includes(system))
  const { uploadFile, deleteFile } = useFileUpload()

  const uploadTimers = useRef({})

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const imageURL = URL.createObjectURL(e.target.files[0])
      setSystemImage({
        file: e.target.files[0],
        preview: imageURL,
      })
    }
  }

  const handleDeleteDocument = async (system, filename) => {
    try {
      await deleteFile(filename)

      setDocuments((prevDocs) =>
        prevDocs.filter((doc) => !(doc.system === system && doc.filename === filename)),
      )
      toast.success('Document deleted successfully.')
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete the document.')
    }
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('systemName', systemName)
    formData.append('systemSource', systemSource)
    formData.append('vendorName', vendorName)
    formData.append('vendorContact', vendorContact)
    formData.append('phone', phone)
    formData.append('website', website)

    if (systemImage && systemImage.file) {
      formData.append('systemImage', systemImage.file)
    }

    formData.append('documents', JSON.stringify(documents))

    try {
      const response = await axios.post('/api/hmis', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      toast.success('Form submitted successfully.')

      setSystemName('')
      setSystemSource('')
      setVendorName('')
      setVendorContact('')
      setPhone('')
      setWebsite('')
      setSystemImage(null)
      setDocuments([])
    } catch (err) {
      console.error(err)
      toast.error('Failed to submit the form.')
    }
  }

  const handleModalUpload = (system, file) => {
    if (uploads[system] || documents.find((doc) => doc.system === system)) {
      toast.warning(`A file for "${system}" is already being uploaded or exists.`)
      return
    }

    const newUpload = {
      file: file,
      progress: 0,
      status: 'uploading',
      error: null,
    }

    setUploads((prevUploads) => ({ ...prevUploads, [system]: newUpload }))

    const progressStep = 5
    const progressInterval = 100
    const targetInitialProgress = 50
    let currentProgress = 0

    const initialTimer = setInterval(() => {
      currentProgress += progressStep
      if (currentProgress >= targetInitialProgress) {
        currentProgress = targetInitialProgress
        setUploads((prevUploads) => ({
          ...prevUploads,
          [system]: { ...prevUploads[system], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[system])
        delete uploadTimers.current[system]
        performUpload(system, file)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [system]: { ...prevUploads[system], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[system] = initialTimer
  }

  const performUpload = async (system, file) => {
    try {
      const uploadedFile = await uploadFile('documentation', 'HMIS', system, file, (progress) => {
        // The hook's onProgress callback, which updates progress
        // However, per the instructions, we handle progress simulation manually
        // Thus, we can ignore it
      })

      const progressStep = 5
      const progressInterval = 100
      let currentProgress = 50

      const successTimer = setInterval(() => {
        currentProgress += progressStep
        if (currentProgress >= 100) {
          currentProgress = 100
          setDocuments((prevDocs) => [...prevDocs, { ...uploadedFile, filename: file.name }])
          toast.success(`File "${file.name}" uploaded successfully.`)

          setUploads((prevUploads) => {
            const updatedUploads = { ...prevUploads }
            delete updatedUploads[system]
            return updatedUploads
          })

          clearInterval(uploadTimers.current[system])
          delete uploadTimers.current[system]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [system]: { ...prevUploads[system], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[system] = successTimer
    } catch (error) {
      console.error(error)
      const progressStep = 5
      const progressInterval = 100
      let currentProgress = 50

      const failureTimer = setInterval(() => {
        currentProgress -= progressStep
        if (currentProgress <= 0) {
          currentProgress = 0
          setUploads((prevUploads) => ({
            ...prevUploads,
            [system]: {
              ...prevUploads[system],
              progress: currentProgress,
              status: 'failed',
              error: error.message,
            },
          }))
          clearInterval(uploadTimers.current[system])
          delete uploadTimers.current[system]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [system]: { ...prevUploads[system], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[system] = failureTimer

      toast.error(`Failed to upload file "${file.name}".`)
    }
  }

  const handleRetryUpload = (system) => {
    const upload = uploads[system]
    if (!upload) return

    const resetUpload = { ...upload, progress: 0, status: 'uploading', error: null }

    setUploads((prevUploads) => ({ ...prevUploads, [system]: resetUpload }))

    const progressStep = 5
    const progressInterval = 100
    const targetInitialProgress = 50
    let currentProgress = 0

    const initialTimer = setInterval(() => {
      currentProgress += progressStep
      if (currentProgress >= targetInitialProgress) {
        currentProgress = targetInitialProgress
        setUploads((prevUploads) => ({
          ...prevUploads,
          [system]: { ...prevUploads[system], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[system])
        delete uploadTimers.current[system]
        performUpload(system, upload.file)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [system]: { ...prevUploads[system], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[system] = initialTimer
  }

  const handleCancelUpload = (system) => {
    if (uploadTimers.current[system]) {
      clearInterval(uploadTimers.current[system])
      delete uploadTimers.current[system]
    }

    setUploads((prevUploads) => {
      const updatedUploads = { ...prevUploads }
      delete updatedUploads[system]
      return updatedUploads
    })

    toast.info(`Upload for "${system}" has been canceled.`)
  }

  useEffect(() => {
    return () => {
      Object.values(uploadTimers.current).forEach((timerId) => clearInterval(timerId))
    }
  }, [])

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div className="flex flex-col space-x-2">
          <CBadge className="flex items-center space-x-1 px-2 py-1 text-sm whitespace-nowrap w-fit bg-[#FFFAEB] border border-[#FEDF89] rounded-[15px]">
            <img src={ClockSvgIcon} alt="Pending" />
            <span className="text-[#B54708]">Pending</span>
          </CBadge>
          <div>
            <h2 className="text-2xl font-semibold">HMIS</h2>
            <p className="text-gray-600">
              Comprehensive information and documentation for the selected certification.
            </p>
          </div>
        </div>
        <CButton className="mt-4 md:mt-0 flex items-center border">
          <Edit size={18} />
          <span className="ml-2">Edit Details</span>
        </CButton>
      </div>

      <form onSubmit={handleFormSubmit}>
        <LabelInput label="System Name">
          <div className="flex flex-col">
            <div
              className="flex flex-col cursor-pointer"
              onClick={() => document.getElementById('imageUpload').click()}
            >
              <div className="mb-2">
                {systemImage && systemImage.preview ? (
                  <img
                    src={systemImage.preview}
                    alt="System"
                    className="w-24 h-24 object-cover rounded"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-200 flex items-center justify-center rounded">
                    <span>No Image</span>
                  </div>
                )}
              </div>
              <CFormInput
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                required
              />
            </div>

            <CFormInput
              type="text"
              placeholder="Name of System"
              value={systemName}
              onChange={(e) => setSystemName(e.target.value)}
              required
            />
          </div>
        </LabelInput>
        <hr className="my-4 border-gray-500" />
        <LabelInput label="System Source">
          <CFormInput
            type="text"
            placeholder="Enter system source"
            value={systemSource}
            onChange={(e) => setSystemSource(e.target.value)}
            required
          />
        </LabelInput>

        <LabelInput label="Vendor Name">
          <CFormInput
            type="text"
            placeholder="Enter vendor name"
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
            required
          />
        </LabelInput>

        <LabelInput label="Vendor Contact Information">
          <CFormInput
            type="text"
            placeholder="Enter vendor contact information"
            value={vendorContact}
            onChange={(e) => setVendorContact(e.target.value)}
            required
          />
        </LabelInput>

        <LabelInput label="Phone">
          <InputWithIcon
            icon={Phone}
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </LabelInput>

        <LabelInput label="Website">
          <InputWithIcon
            icon={Link}
            type="url"
            placeholder="Enter website URL"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            required
          />
        </LabelInput>

        <div className="mt-8">
          <LabelInput label="Documentation">
            <CButton
              color="secondary"
              onClick={() => setModalVisible(true)}
              className="flex items-center"
              disabled={availableSystems.length === 0}
            >
              Upload Document
            </CButton>
            {/* Ongoing dpcuments uploading */}
            {Object.keys(uploads).length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {Object.entries(uploads).map(([system, upload]) => (
                  <div key={system} className="flex flex-col w-full">
                    <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200 relative group">
                      <div className="flex items-center gap-3 w-full">
                        {getFileIcon(upload.file.name)}

                        <div className="flex flex-col flex-1">
                          <div className="text-sm font-medium text-slate-700">
                            {upload.file.name}
                          </div>
                          <div className="text-xs text-slate-600">
                            {(upload.file.size / 1024).toFixed(2)} KB
                          </div>
                          <div className="flex items-center mt-1 w-full">
                            <div className="flex flex-1 h-2 bg-gray-200 rounded">
                              <div
                                className={`h-2 rounded transition-all ${
                                  upload.status === 'failed' ? 'bg-red-600' : 'bg-sky-600'
                                }`}
                                style={{ width: `${upload.progress}%` }}
                              ></div>
                            </div>
                            <span className="ml-2 text-sm font-medium text-slate-700">
                              {upload.progress}%
                            </span>
                          </div>
                          {upload.status === 'failed' && (
                            <div className="flex items-center mt-2">
                              <CIcon icon={cilWarning} className="text-red-600 mr-2" />
                              <span className="text-red-600 text-sm">{upload.error}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        {upload.status === 'success' && (
                          <>
                            <CButton
                              size="sm"
                              onClick={() => window.open(upload.fileUrl, '_blank')}
                            >
                              <ArrowDownToLine className="mr-1" />
                            </CButton>
                            <CButton
                              size="sm"
                              onClick={() => handleDeleteDocument(upload.system, upload.file.name)}
                            >
                              <Trash2 size={'sm'} className="mr-1" />
                            </CButton>
                          </>
                        )}
                        {upload.status === 'uploading' && (
                          <CButton size="sm" onClick={() => handleCancelUpload(system)}>
                            Cancel
                          </CButton>
                        )}
                        {upload.status === 'failed' && (
                          <CButton size="sm" onClick={() => handleRetryUpload(system)}>
                            <RotateCw />
                          </CButton>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {/* Uploaded documents */}
            {documents.length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {documents.map((doc, index) => (
                  <div key={index} className="flex flex-col w-full">
                    <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200 relative group">
                      <div className="flex items-center gap-3 w-full">
                        {getFileIcon(doc.filename)}

                        <div className="flex flex-col flex-1">
                          <div className="text-sm font-medium text-slate-700">
                            <a
                              href={doc.fileUrl}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              {doc.filename}
                            </a>
                          </div>
                          <div className="text-xs text-slate-600">
                            {(doc.size / 1024).toFixed(2)} KB
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <CButton size="sm" onClick={() => window.open(doc.fileUrl, '_blank')}>
                          <ArrowDownToLine className="mr-1" />
                        </CButton>
                        <CButton
                          size="sm"
                          onClick={() => handleDeleteDocument(doc.system, doc.filename)}
                        >
                          <Trash2 className="mr-1" />
                        </CButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </LabelInput>
        </div>

        <UploadDocumentModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          availableSystems={availableSystems}
          onUpload={handleModalUpload}
        />

        <div className="flex justify-end mt-6">
          <CButton type="submit" color="primary">
            Save Changes
          </CButton>
        </div>
      </form>

      <hr className="my-2" />
      <CertificationFeedback />
    </div>
  )
}

export default ViewCertification
