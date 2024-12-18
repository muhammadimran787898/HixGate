import React, { useState, useEffect, useRef } from 'react'
import { CButton, CBadge, CFormInput, CFormSelect, CSpinner } from '@coreui/react'
import { toastNotification } from '@src/utils/ToastNotifications'
import { useParams } from 'react-router-dom'
import ClockSvgIcon from '../../../assets/images/clock.svg'
import {
  ArrowDownToLine,
  Check,
  Edit,
  Link,
  LucideCheckCheck,
  Phone,
  Plus,
  RotateCw,
  Trash2,
} from 'lucide-react'
import UploadDocumentModal from './UploadDocumentModal'
import useFileUpload from '@src/hooks/useFileUpload'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import CertificationFeedback from './FeedBack/CertificationFeedback'
import { useForm, Controller } from 'react-hook-form'
import { useCertificationSystems } from '@src/hooks/useCertificationSystems'
import { useAtom } from 'jotai'
import { AllsystemcertificationAtom } from '@src/state/atoms/systemCertification'
import { LabelInput, InputWithIcon, getFileIcon } from './helper'
import { FILE_SERVER_URL } from '@src/api/apiConfig'
const { systemCertificationAtom } = AllsystemcertificationAtom

const ViewCertification = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [systemImage, setSystemImage] = useState(null)
  const [documents, setDocuments] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [uploads, setUploads] = useState({})
  const { systemName } = useParams()

  const [certifiedSystems, setCertifiedSystems] = useAtom(systemCertificationAtom)

  const {
    certifiedSystems: fetchedSystems,
    isLoading,
    isError,
    fetchAllCertifiedSystems,
    updateCertificationSystem,
  } = useCertificationSystems()

  const data = certifiedSystems.find((cert) => cert.name === systemName)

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
      system_source: '',
      vendor_name: '',
      vendor_phone_number: '',
      vendor_email: '',
      vendor_website: '',
      acknowledgment_of_requirements: false,
    },
  })

  const mandatoryDocs = ['Security Protocols', 'Data Flow Diagrams', 'System Architecture']
  const uploadedDocuments = Array.isArray(documents)
    ? documents.map((doc) => doc.document_type)
    : []
  const documentTypes = ['Security Protocols', 'Data Flow Diagrams', 'System Architecture']

  const availableDocumentTypes = documentTypes.filter((type) => !uploadedDocuments.includes(type))

  const allAvailableTypesForModal = [...availableDocumentTypes, 'Other']

  const { uploadFile } = useFileUpload()
  const uploadTimers = useRef({})

  const systemSource = watch('system_source')
  const systemNameVal = watch('system_name')
  const typeOfApplicationVal = watch('type_of_application')

  const vendorName = watch('vendor_name')
  const vendorEmail = watch('vendor_email')
  const vendorPhone = watch('vendor_phone_number')
  const vendorWebsite = watch('vendor_website')

  const showVendorFields =
    systemSource === 'Commercial Software' || systemSource === 'Licensed Software'

  const vendorFieldsComplete =
    !showVendorFields ||
    (vendorName &&
      (systemSource !== 'Licensed Software' || vendorEmail) &&
      vendorPhone &&
      vendorWebsite)

  const hasAllMandatoryDocs = mandatoryDocs.every((mDoc) =>
    documents.some((doc) => doc.document_type === mDoc),
  )

  const canSave =
    hasAllMandatoryDocs &&
    vendorFieldsComplete &&
    systemNameVal &&
    typeOfApplicationVal &&
    systemSource &&
    (!showVendorFields ||
      (vendorName && vendorPhone && (systemSource !== 'Licensed Software' || vendorEmail)))

  const isApproved = data && data.docstatus === 1
  const canEdit = !isApproved

  useEffect(() => {
    if (!isError && fetchedSystems && fetchedSystems.length > 0) {
      setCertifiedSystems(fetchedSystems)
    }
  }, [fetchedSystems, isError, setCertifiedSystems])

  useEffect(() => {
    if (data) {
      reset({
        system_name: data.system_name || '',
        version_number: data.version_number || '',
        type_of_application: data.type_of_application || '',
        system_source: data.system_source || '',
        vendor_name: data.vendor_name || '',
        vendor_phone_number: data.vendor_phone_number || '',
        vendor_email: data.vendor_email || '',
        vendor_website: data.vendor_website || '',
        acknowledgment_of_requirements: data.acknowledgment_of_requirements || false,
      })

      if (data.system_logo) {
        setSystemImage({
          file: null,
          preview: FILE_SERVER_URL + data.system_logo,
          file_url: data.system_logo,
        })
      } else {
        setSystemImage(null)
      }

      if (Array.isArray(data.documents)) {
        const mappedDocs = data.documents.map((doc) => ({
          filename: doc.document_name,
          document_type: doc.document_type,
          fileUrl: doc.file_url,
          size: 0,
          description: doc.description || '',
        }))
        setDocuments(mappedDocs)
      } else {
        setDocuments([])
      }
    }
  }, [data, reset])

  const handleImageChange = async (e) => {
    if (!isEditing || isApproved) return
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      try {
        const uploadedFile = await uploadFile('system_logo', file)
        setSystemImage({
          file: file,
          preview: FILE_SERVER_URL + uploadedFile.fileUrl,
          file_url: uploadedFile.fileUrl,
        })
        toastNotification(`System logo "${file.name}" uploaded successfully.`, 'success')
      } catch (err) {
        console.error(err)
        toastNotification(`Failed to upload system logo.`, 'error')
      }
    }
  }

  const handleDeleteDocument = async (docType, filename) => {
    if (isApproved) return
    setDocuments((prevDocs) =>
      prevDocs.filter((doc) => !(doc.document_type === docType && doc.filename === filename)),
    )
    toastNotification(`"${docType}" document removed.`, 'success')
  }

  const onSubmit = async (formData) => {
    const finalDocuments = documents.map((doc) => ({
      document_name: doc.filename,
      document_type: doc.document_type,
      file_url: doc.fileUrl,
      description: doc.description,
    }))

    const payload = {
      name: systemName,
      system_name: formData.system_name,
      version_number: formData.version_number,
      type_of_application: formData.type_of_application,
      system_source: formData.system_source,
      vendor_name:
        formData.system_source === 'Commercial Software' ||
        formData.system_source === 'Licensed Software'
          ? formData.vendor_name
          : '',
      vendor_phone_number:
        formData.system_source === 'Commercial Software' ||
        formData.system_source === 'Licensed Software'
          ? formData.vendor_phone_number
          : '',
      vendor_email: formData.system_source === 'Licensed Software' ? formData.vendor_email : '',
      vendor_website:
        formData.system_source === 'Commercial Software' ||
        formData.system_source === 'Licensed Software'
          ? formData.vendor_website
          : '',
      acknowledgment_of_requirements: formData.acknowledgment_of_requirements ? 1 : 0,
      system_logo: systemImage && systemImage.file_url ? systemImage.file_url : data.system_logo,
      documents: finalDocuments,
    }

    try {
      await updateCertificationSystem(payload, systemName)
      // toastNotification('Form submitted successfully', 'success')
      setIsEditing(false)
    } catch (err) {
      console.error(err)
      toastNotification('Failed to submit the form', 'error')
    }
  }

  const handleModalUpload = (docType, file, description) => {
    if (!isEditing || isApproved) return
    if (
      docType !== 'Other' &&
      (uploads[docType] || documents.find((doc) => doc.document_type === docType))
    ) {
      toastNotification(`A file for "${docType}" already exists.`, 'warning')
      return
    }

    const newUpload = {
      file: file,
      progress: 0,
      status: 'uploading',
      error: null,
      document_type: docType,
      description: description || '',
    }

    setUploads((prevUploads) => ({ ...prevUploads, [docType]: newUpload }))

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
          [docType]: { ...prevUploads[docType], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[docType])
        delete uploadTimers.current[docType]
        performUpload(docType, file, description)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [docType]: { ...prevUploads[docType], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[docType] = initialTimer
  }

  const performUpload = async (docType, file, description) => {
    try {
      const uploadedFile = await uploadFile(docType, file)
      const progressStep = 5
      const progressInterval = 100
      let currentProgress = 50

      const successTimer = setInterval(() => {
        currentProgress += progressStep
        if (currentProgress >= 100) {
          currentProgress = 100
          setDocuments((prevDocs) => [
            ...prevDocs,
            {
              filename: file.name,
              document_type: docType,
              fileUrl: uploadedFile.fileUrl,
              size: file.size,
              description: description || '',
            },
          ])
          toastNotification(`File "${file.name}" uploaded successfully.`, 'success')

          setUploads((prevUploads) => {
            const updatedUploads = { ...prevUploads }
            delete updatedUploads[docType]
            return updatedUploads
          })

          clearInterval(uploadTimers.current[docType])
          delete uploadTimers.current[docType]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [docType]: { ...prevUploads[docType], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[docType] = successTimer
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
            [docType]: {
              ...prevUploads[docType],
              progress: currentProgress,
              status: 'failed',
              error: error.message,
            },
          }))
          clearInterval(uploadTimers.current[docType])
          delete uploadTimers.current[docType]
        } else {
          setUploads((prevUploads) => ({
            ...prevUploads,
            [docType]: { ...prevUploads[docType], progress: currentProgress },
          }))
        }
      }, progressInterval)

      uploadTimers.current[docType] = failureTimer

      toastNotification(`Failed to upload file "${file.name}".`, 'error')
    }
  }

  const handleRetryUpload = (docType) => {
    if (!isEditing || isApproved) return
    const upload = uploads[docType]
    if (!upload) return

    const resetUpload = { ...upload, progress: 0, status: 'uploading', error: null }

    setUploads((prevUploads) => ({ ...prevUploads, [docType]: resetUpload }))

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
          [docType]: { ...prevUploads[docType], progress: currentProgress },
        }))
        clearInterval(uploadTimers.current[docType])
        delete uploadTimers.current[docType]
        performUpload(docType, upload.file, upload.description)
      } else {
        setUploads((prevUploads) => ({
          ...prevUploads,
          [docType]: { ...prevUploads[docType], progress: currentProgress },
        }))
      }
    }, progressInterval)

    uploadTimers.current[docType] = initialTimer
  }

  const handleCancelUpload = (docType) => {
    if (!isEditing || isApproved) return
    if (uploadTimers.current[docType]) {
      clearInterval(uploadTimers.current[docType])
      delete uploadTimers.current[docType]
    }

    setUploads((prevUploads) => {
      const updatedUploads = { ...prevUploads }
      delete updatedUploads[docType]
      return updatedUploads
    })

    toastNotification(`Upload for "${docType}" has been canceled.`, 'info')
  }

  useEffect(() => {
    return () => {
      Object.values(uploadTimers.current).forEach((timerId) => clearInterval(timerId))
    }
  }, [])

  const handleEditToggle = () => {
    if (!canEdit) return
    if (isEditing) {
      setIsEditing(false)
      if (data) {
        reset({
          system_name: data.system_name || '',
          version_number: data.version_number || '',
          type_of_application: data.type_of_application || '',
          system_source: data.system_source || '',
          vendor_name: data.vendor_name || '',
          vendor_phone_number: data.vendor_phone_number || '',
          vendor_email: data.vendor_email || '',
          vendor_website: data.vendor_website || '',
          acknowledgment_of_requirements: data.acknowledgment_of_requirements || false,
        })

        if (data.system_logo) {
          setSystemImage({
            file: null,
            preview: FILE_SERVER_URL + data.system_logo,
            file_url: data.system_logo,
          })
        } else {
          setSystemImage(null)
        }

        if (Array.isArray(data.documents)) {
          const mappedDocs = data.documents.map((doc) => ({
            filename: doc.document_name,
            document_type: doc.document_type,
            fileUrl: doc.file_url,
            size: 0,
            description: doc.description || '',
          }))
          setDocuments(mappedDocs)
        } else {
          setDocuments([])
        }
      }
      setUploads({})
    } else {
      setIsEditing(true)
    }
  }

  let badgeContent, badgeStyle, badgeTextColor
  if (data && data.docstatus === 1) {
    badgeContent = 'Approved'
    badgeStyle = 'bg-green-100 border border-green-300 text-green-800'
    badgeTextColor = 'text-green-800'
  } else {
    badgeContent = 'Pending'
    badgeStyle = 'bg-[#FFFAEB] border border-[#FEDF89]'
    badgeTextColor = 'text-[#B54708]'
  }

  return (
    <div className="relative p-4">
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-50 flex justify-center items-center z-50">
          <CSpinner color="primary" />
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div className="flex flex-col space-x-2">
          <CBadge
            className={`flex items-center space-x-1 px-2 py-1 text-sm whitespace-nowrap w-fit rounded-[15px] ${badgeStyle}`}
          >
            {data && data.docstatus === 1 ? <Check /> : <img src={ClockSvgIcon} alt="Pending" />}
            <span className={badgeTextColor}>{badgeContent}</span>
          </CBadge>
          <div>
            <h2 className="text-2xl font-semibold">{data?.system_name}</h2>
            <p className="text-gray-600">
              Comprehensive information and documentation for the selected certification.
            </p>
          </div>
        </div>
        {!isApproved && (
          <CButton className="mt-4 md:mt-0 flex items-center border" onClick={handleEditToggle}>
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
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <LabelInput label="System Name">
          <div className="flex flex-col">
            <div
              className={`flex flex-col cursor-pointer ${!isEditing || isApproved ? 'pointer-events-none' : ''}`}
              onClick={() =>
                isEditing && !isApproved && document.getElementById('imageUpload').click()
              }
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
                disabled={!isEditing || isApproved}
              />
            </div>

            <CFormInput
              type="text"
              placeholder="Enter System Name"
              {...register('system_name', { required: true })}
              disabled={!isEditing || isApproved}
              className="mt-2"
            />
            {errors.system_name && (
              <span className="text-red-500 text-sm">This field is required</span>
            )}
          </div>
        </LabelInput>

        <hr className="my-4 border-gray-500" />

        <LabelInput label="System Type">
          <Controller
            control={control}
            name="type_of_application"
            defaultValue=""
            rules={{ required: true }}
            render={({ field }) => (
              <CFormSelect {...field} disabled={!isEditing || isApproved}>
                <option value="">Select System Type</option>
                <option value="Hospital Management Information System (HMIS)">
                  Hospital Management Information System (HMIS)
                </option>
              </CFormSelect>
            )}
          />
          {errors.type_of_application && (
            <span className="text-red-500 text-sm">This field is required</span>
          )}
        </LabelInput>

        <LabelInput label="System Source">
          <Controller
            control={control}
            name="system_source"
            defaultValue=""
            rules={{ required: true }}
            render={({ field }) => (
              <CFormSelect {...field} disabled={!isEditing || isApproved}>
                <option value="">Select System Source</option>
                <option value="Custom Software">Custom Software</option>
                <option value="Open Source Software">Open Source Software</option>
                <option value="Commercial Software">Commercial Software</option>
                <option value="Licensed Software">Licensed Software</option>
              </CFormSelect>
            )}
          />
          {errors.system_source && (
            <span className="text-red-500 text-sm">This field is required</span>
          )}
        </LabelInput>

        {showVendorFields && (
          <>
            <LabelInput label="Vendor Name">
              <CFormInput
                type="text"
                placeholder="Enter Vendor Name"
                {...register('vendor_name', { required: true })}
                disabled={!isEditing || isApproved}
              />
              {errors.vendor_name && (
                <span className="text-red-500 text-sm">This field is required</span>
              )}
            </LabelInput>

            {systemSource === 'Licensed Software' && (
              <LabelInput label="Vendor Email">
                <CFormInput
                  type="email"
                  placeholder="Enter Vendor Email"
                  {...register('vendor_email', { required: true })}
                  disabled={!isEditing || isApproved}
                />
                {errors.vendor_email && (
                  <span className="text-red-500 text-sm">This field is required</span>
                )}
              </LabelInput>
            )}

            <LabelInput label="Vendor Contact (Phone Number)">
              <InputWithIcon
                icon={Phone}
                type="tel"
                placeholder="Enter vendor phone number"
                {...register('vendor_phone_number', {
                  required: true,
                  pattern: {
                    value: /^\+254[0-9]{9}$/,
                    message: 'Phone number must start with +254 and be followed by 9 digits',
                  },
                })}
                disabled={!isEditing || isApproved}
              />
              {errors.vendor_phone_number && (
                <span className="text-red-500 text-sm">{errors.vendor_phone_number.message}</span>
              )}
            </LabelInput>

            <LabelInput label="Vendor Website">
              <InputWithIcon
                icon={Link}
                type="url"
                placeholder="Enter Vendor Website"
                {...register('vendor_website', {
                  required: false,
                  pattern: {
                    value:
                      /(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z]{2,}(\.[a-zA-Z]{2,})(\.[a-zA-Z]{2,})?\/[a-zA-Z0-9]{2,}|((https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z]{2,}(\.[a-zA-Z]{2,})(\.[a-zA-Z]{2,})?)|(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})?/g,
                    message: 'Invalid website url',
                  },
                })}
                disabled={!isEditing || isApproved}
              />
              {errors.vendor_website && (
                <span className="text-red-500 text-sm">{errors.vendor_website.message}</span>
              )}
            </LabelInput>
          </>
        )}

        <div className="mt-8">
          <LabelInput label="Documentation">
            <div className="text-center">
              {!isApproved && (
                <CButton
                  color="primary"
                  onClick={() => setModalVisible(true)}
                  className="flex items-center"
                  style={{ backgroundColor: '#176BB1', border: '0px' }}
                  disabled={!isEditing || allAvailableTypesForModal.length === 0}
                >
                  <Plus className="mr-2" /> Upload Document
                </CButton>
              )}
            </div>

            {Object.keys(uploads).length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {Object.entries(uploads).map(([docType, upload]) => (
                  <div key={docType} className="flex flex-col w-full">
                    <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200 relative group">
                      <div className="flex items-center gap-3 w-full">
                        {getFileIcon(upload.file.name)}

                        <div className="flex flex-col flex-1">
                          <div className="text-sm font-medium text-slate-700">
                            {upload.document_type}
                          </div>
                          <div className="text-xs text-slate-600">{upload.file.name}</div>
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
                        {upload.status === 'uploading' && !isApproved && (
                          <CButton size="sm" onClick={() => handleCancelUpload(docType)}>
                            Cancel
                          </CButton>
                        )}
                        {upload.status === 'failed' && !isApproved && (
                          <CButton size="sm" onClick={() => handleRetryUpload(docType)}>
                            <RotateCw />
                          </CButton>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {Array.isArray(documents) && documents.length > 0 && (
              <div className="mt-4 flex flex-col space-y-4">
                {documents.map((doc, index) => (
                  <div key={index} className="flex flex-col w-full">
                    <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200 relative group">
                      <div className="flex items-center gap-3 w-full">
                        {getFileIcon(doc.filename)}

                        <div className="flex flex-col flex-1">
                          <div className="text-sm font-medium text-slate-700">
                            {doc.document_type}
                          </div>
                          <div className="text-xs font-medium text-slate-700">{doc.filename}</div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <CButton
                          size="sm"
                          onClick={() => window.open(FILE_SERVER_URL + doc.fileUrl, '_blank')}
                        >
                          <ArrowDownToLine className="mr-1" />
                        </CButton>
                        {!isApproved && (
                          <CButton
                            size="sm"
                            onClick={() => handleDeleteDocument(doc.document_type, doc.filename)}
                            disabled={!isEditing || isApproved}
                          >
                            <Trash2 className="mr-1" />
                          </CButton>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </LabelInput>
        </div>

        {!isApproved && (
          <UploadDocumentModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            availableDocumentTypes={allAvailableTypesForModal}
            onUpload={handleModalUpload}
          />
        )}

        {!isApproved && isEditing && (
          <div className="flex justify-end mt-6">
            <div className="text-white">
              <button
                type="submit"
                className="px-4 py-2 bg-[#176BB1] rounded border border-[#176BB1] hover:bg-white hover:text-[#176BB1] transition-all duration-300 ease-in-out flex items-center"
                disabled={!canSave || isLoading}
              >
                {isLoading && <CSpinner size="sm" color="white" className="mr-2" />}
                Save Changes
              </button>
            </div>
          </div>
        )}
      </form>

      <hr className="my-2" />
      <CertificationFeedback />
    </div>
  )
}

export default ViewCertification
