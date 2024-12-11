import React, { useState, useEffect, useRef } from 'react'
import { CButton, CBadge, CFormInput, CFormLabel, CFormSelect } from '@coreui/react'
import axios from 'axios'
import { toastNotification } from '@src/utils/ToastNotifications'
import { useParams } from 'react-router-dom'
import ClockSvgIcon from '../../../assets/images/clock.svg'
import { ArrowDownToLine, Edit, Link, Phone, Plus, RotateCw, Trash2 } from 'lucide-react'
import UploadDocumentModal from './UploadDocumentModal'
import useFileUpload from '@src/hooks/useFileUpload'
import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileAlt } from 'react-icons/fa'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import CertificationFeedback from './FeedBack/CertificationFeedback'
import { useForm, Controller } from 'react-hook-form'
import useFetchSystemsData from '@src/hooks/useFetchSystemsData' // Ensure this hook is correctly implemented
import { useCertificationSystems } from '@src/hooks/useCertificationSystems.js'
// import { systemCertificationAtom as systemCrtificationAtom } from '@src/state/atoms/systemCertification'
import { useAtom } from 'jotai'
import { systemCrtificationAtom } from './../certificationLandingpage/index'

const LabelInput = ({ label, children }) => {
  return (
    <div className="flex flex-col md:flex-row items-start mb-4">
      <CFormLabel className="w-full md:w-1/3 text-left mb-2 md:mb-0 font-bold">{label}</CFormLabel>
      <div className="w-full md:w-2/3">{children}</div>
    </div>
  )
}

const InputWithIcon = ({ icon: IconComponent, disabled, ...props }) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <IconComponent className="w-5 h-5 text-gray-400" />
      </div>
      <CFormInput className="pl-10" disabled={disabled} {...props} />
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
  const [isEditing, setIsEditing] = useState(false)
  const [systemImage, setSystemImage] = useState(null)
  const [documents, setDocuments] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [uploads, setUploads] = useState({})
  const { data, saveChanges } = useFetchSystemsData()
  const { systemName } = useParams()

  const [singlecertificate] = useAtom(systemCrtificationAtom)

  const selectedCertificate = singlecertificate.find((cert) => cert.name === systemName)
  {
    console.log(singlecertificate, systemName, selectedCertificate.name, 'data')
  }

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      system_name: '',
      version_number: '',
      type_of_application: '',
      system_type: '',
      vendor_name: '',
      vendor_phone_number: '',
      vendor_email: '',
      phone: '',
      website: '',
      acknowledgment_of_requirements: false,
    },
  })

  const documentTypes = ['security_protocols', 'data_flow_diagrams', 'system_architecture']

  const uploadedDocuments = Array.isArray(documents) ? documents.map((doc) => doc.type) : []
  const availableDocumentTypes = documentTypes.filter((type) => !uploadedDocuments.includes(type))
  const { uploadFile, deleteFile } = useFileUpload()

  const uploadTimers = useRef({})

  const systemType = watch('system_type')

  useEffect(() => {
    if (data) {
      reset({
        system_name: data.system_name || '',
        version_number: data.version_number || '',
        type_of_application: data.type_of_application || '',
        system_type: data.system_type || '',
        vendor_name: data.vendor_name || '',
        vendor_phone_number: data.vendor_phone_number || '',
        vendor_email: data.vendor_email || '',
        phone: data.vendor_phone_number || '',
        website: data.vendor_email || '', // Adjust if necessary
        acknowledgment_of_requirements: data.acknowledgment_of_requirements || false,
        // Add other fields as necessary
      })
      if (data.system_logo) {
        setSystemImage({
          file: null,
          preview: data.system_logo, // Assuming this is a URL
        })
      }
      if (Array.isArray(data.documents)) {
        setDocuments(data.documents)
      } else {
        setDocuments([])
      }
    }
  }, [data, reset])

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const imageURL = URL.createObjectURL(e.target.files[0])
      setSystemImage({
        file: e.target.files[0],
        preview: imageURL,
      })
    }
  }

  const handleDeleteDocument = async (type, filename) => {
    try {
      await deleteFile(filename)

      setDocuments((prevDocs) =>
        prevDocs.filter((doc) => !(doc.type === type && doc.filename === filename)),
      )
      toastNotification('Document deleted successfully', 'success')
    } catch (err) {
      console.error(err)
      toastNotification('Failed to delete the document', 'error')
    }
  }

  const onSubmit = async (formData) => {
    // Map formData to the required structure
    const payload = {
      system_name: formData.system_name,
      version_number: formData.version_number,
      type_of_application: formData.type_of_application,
      system_type: formData.system_type,
      vendor_name: formData.system_type === 'Licensed Software' ? formData.vendor_name : '',
      vendor_phone_number:
        formData.system_type === 'Licensed Software' ? formData.vendor_phone_number : '',
      vendor_email: formData.system_type === 'Licensed Software' ? formData.vendor_email : '',
      phone: formData.phone,
      website: formData.website,
      acknowledgment_of_requirements: formData.acknowledgment_of_requirements ? 1 : 0,
      // Add other fields as necessary
      documents: JSON.stringify(documents),
      systemImage: systemImage ? systemImage.file : null,
    }

    try {
      await saveChanges(payload)
      toastNotification('Form submitted successfully', 'success')
      setIsEditing(false)
    } catch (err) {
      console.error(err)
      toastNotification('Failed to submit the form', 'error')
    }
  }

  const handleModalUpload = (type, file) => {
    if (uploads[type] || documents.find((doc) => doc.type === type)) {
      toastNotification(`A file for "${type}" is already being uploaded or exists.`, 'warning')
      return
    }

    const newUpload = {
      file: file,
      progress: 0,
      status: 'uploading',
      error: null,
      type: type,
    }

    setUploads((prevUploads) => ({ ...prevUploads, [type]: newUpload }))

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
          [type]: { ...prevUploads[type], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[type])
        delete uploadTimers.current[type]
        performUpload(type, file)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [type]: { ...prevUploads[type], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[type] = initialTimer
  }

  const performUpload = async (type, file) => {
    try {
      const uploadedFile = await uploadFile('documentation', 'HMIS', type, file, (progress) => {
        // Handle progress if needed
      })

      const progressStep = 5
      const progressInterval = 100
      let currentProgress = 50

      const successTimer = setInterval(() => {
        currentProgress += progressStep
        if (currentProgress >= 100) {
          currentProgress = 100
          setDocuments((prevDocs) => [
            ...prevDocs,
            { ...uploadedFile, filename: file.name, type: type },
          ])
          toastNotification(`File "${file.name}" uploaded successfully.`, 'success')

          setUploads((prevUploads) => {
            const updatedUploads = { ...prevUploads }
            delete updatedUploads[type]
            return updatedUploads
          })

          clearInterval(uploadTimers.current[type])
          delete uploadTimers.current[type]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [type]: { ...prevUploads[type], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[type] = successTimer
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
            [type]: {
              ...prevUploads[type],
              progress: currentProgress,
              status: 'failed',
              error: error.message,
            },
          }))
          clearInterval(uploadTimers.current[type])
          delete uploadTimers.current[type]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [type]: { ...prevUploads[type], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[type] = failureTimer

      toastNotification(`Failed to upload file "${file.name}".`, 'error')
    }
  }

  const handleRetryUpload = (type) => {
    const upload = uploads[type]
    if (!upload) return

    const resetUpload = { ...upload, progress: 0, status: 'uploading', error: null }

    setUploads((prevUploads) => ({ ...prevUploads, [type]: resetUpload }))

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
          [type]: { ...prevUploads[type], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[type])
        delete uploadTimers.current[type]
        performUpload(type, upload.file)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [type]: { ...prevUploads[type], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[type] = initialTimer
  }

  const handleCancelUpload = (type) => {
    if (uploadTimers.current[type]) {
      clearInterval(uploadTimers.current[type])
      delete uploadTimers.current[type]
    }

    setUploads((prevUploads) => {
      const updatedUploads = { ...prevUploads }
      delete updatedUploads[type]
      return updatedUploads
    })

    toastNotification(`Upload for "${type}" has been canceled.`, 'info')
  }

  useEffect(() => {
    return () => {
      Object.values(uploadTimers.current).forEach((timerId) => clearInterval(timerId))
    }
  }, [])

  const handleModalVisibile = () => {
    setModalVisible(true)
  }

  return (
    <div className="p-4  ">
      <pre>{JSON.stringify(selectedCertificate, null, 2)}</pre>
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
        <CButton
          className="mt-4 md:mt-0 flex items-center border"
          onClick={() => {
            if (isEditing) {
              // Cancel editing
              setIsEditing(false)
              reset()
              if (data.system_logo) {
                setSystemImage({
                  file: null,
                  preview: data.system_logo,
                })
              } else {
                setSystemImage(null)
              }
              setDocuments(data.documents || [])
              setUploads({})
            } else {
              setIsEditing(true)
            }
          }}
        >
          {isEditing ? (
            <>
              <span className="ml-2">Cancel</span>
            </>
          ) : (
            <>
              <Edit size={18} />
              <span className="ml-2">Edit Details</span>
            </>
          )}
        </CButton>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <LabelInput label="System Name">
          <div className="flex flex-col">
            <div
              className={`flex flex-col cursor-pointer ${!isEditing ? 'pointer-events-none' : ''}`}
              onClick={() => isEditing && document.getElementById('imageUpload').click()}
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
                disabled={!isEditing}
              />
            </div>

            <CFormInput
              type="text"
              placeholder="Name of System"
              {...register('system_name', { required: true })}
              disabled={!isEditing}
              className="mt-2"
            />
            {errors.system_name && (
              <span className="text-red-500 text-sm">This field is required</span>
            )}
          </div>
        </LabelInput>
        <hr className="my-4 border-gray-500" />
        <LabelInput label="System Source">
          <CFormInput
            type="text"
            placeholder="Enter system source"
            {...register('type_of_application', { required: true })}
            disabled={!isEditing}
          />
          {errors.type_of_application && (
            <span className="text-red-500 text-sm">This field is required</span>
          )}
        </LabelInput>

        <LabelInput label="System Type">
          <Controller
            control={control}
            name="system_type"
            rules={{ required: true }}
            render={({ field }) => (
              <CFormSelect {...field} disabled={!isEditing}>
                <option value="">Select System Type</option>
                <option value="Licensed Software">Licensed Software</option>
                <option value="Open Source Software">Open Source Software</option>
                <option value="Custom Software">Custom Software</option>
              </CFormSelect>
            )}
          />
          {errors.system_type && (
            <span className="text-red-500 text-sm">This field is required</span>
          )}
        </LabelInput>

        {systemType === 'Licensed Software' && (
          <>
            <LabelInput label="Vendor Name">
              <CFormInput
                type="text"
                placeholder="Enter vendor name"
                {...register('vendor_name', { required: true })}
                disabled={!isEditing}
              />
              {errors.vendor_name && (
                <span className="text-red-500 text-sm">This field is required</span>
              )}
            </LabelInput>

            <LabelInput label="Vendor Contact Information">
              <CFormInput
                type="text"
                placeholder="Enter vendor contact information"
                {...register('vendor_phone_number', { required: true })}
                disabled={!isEditing}
              />
              {errors.vendor_phone_number && (
                <span className="text-red-500 text-sm">This field is required</span>
              )}
            </LabelInput>

            <LabelInput label="Vendor Email">
              <CFormInput
                type="email"
                placeholder="Enter vendor email"
                {...register('vendor_email', { required: true })}
                disabled={!isEditing}
              />
              {errors.vendor_email && (
                <span className="text-red-500 text-sm">This field is required</span>
              )}
            </LabelInput>
          </>
        )}

        <LabelInput label="Phone">
          <InputWithIcon
            icon={Phone}
            type="tel"
            placeholder="Enter phone number"
            {...register('phone', { required: true })}
            disabled={!isEditing}
          />
          {errors.phone && <span className="text-red-500 text-sm">This field is required</span>}
        </LabelInput>

        <LabelInput label="Website">
          <InputWithIcon
            icon={Link}
            type="url"
            placeholder="Enter website URL"
            {...register('website', { required: true })}
            disabled={!isEditing}
          />
          {errors.website && <span className="text-red-500 text-sm">This field is required</span>}
        </LabelInput>

        <div className="mt-8">
          <LabelInput label="Documentation">
            <div className="text-center">
              <CButton
                color="primary"
                onClick={() => setModalVisible(true)}
                className="flex items-center"
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                disabled={availableDocumentTypes.length === 0 || !isEditing}
              >
                <Plus className="mr-2" /> Upload Document
              </CButton>
            </div>

            {/* Ongoing documents uploading */}
            {Object.keys(uploads).length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {Object.entries(uploads).map(([type, upload]) => (
                  <div key={type} className="flex flex-col w-full">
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
                              onClick={() => handleDeleteDocument(upload.type, upload.file.name)}
                            >
                              <Trash2 size={'sm'} className="mr-1" />
                            </CButton>
                          </>
                        )}
                        {upload.status === 'uploading' && (
                          <CButton size="sm" onClick={() => handleCancelUpload(type)}>
                            Cancel
                          </CButton>
                        )}
                        {upload.status === 'failed' && (
                          <CButton size="sm" onClick={() => handleRetryUpload(type)}>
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
            {Array.isArray(documents) && documents.length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {documents.length > 0 &&
                  documents !== undefined &&
                  documents.map((doc, index) => (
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
                            onClick={() => handleDeleteDocument(doc.type, doc.filename)}
                            disabled={!isEditing}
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
          availableSystems={availableDocumentTypes}
          onUpload={handleModalUpload}
        />

        <div className="flex justify-end mt-6">
          {isEditing && (
            <div className="text-white">
              <button
                type="submit"
                className="  px-2 py-2 bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </form>

      <hr className="my-2" />
      <CertificationFeedback />
    </div>
  )
}

export default ViewCertification
