import React, { useEffect, useState } from 'react'
import { Stepper, Step } from 'react-form-stepper'
import { useForm, FormProvider } from 'react-hook-form'
import Requirementsandstandards from './Requirementsandstandards'
import DocumentsUpload from './UploadDocuments/DocumentsUpload'
import BasicSysteminformation from './BasicSysteminformation'
import { useCertificationSystems } from '@src/hooks/useCertificationSystems'
import { toastNotification } from '@src/utils/ToastNotifications'
import {
  CButton,
  CSpinner,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from '@coreui/react'
import useFileUpload from '@src/hooks/useFileUpload'
import { getCookie } from '@src/utils/CookieUtils'
import { CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const steps = [
  { id: 0, name: 'Requirements and Standards' },
  { id: 1, name: 'Basic System Information' },
  { id: 2, name: 'Uploading Documentation' },
]

const StepIndicator = () => {
  const methods = useForm({
    defaultValues: {
      acknowledgment_of_requirements: false,
      system_name: '',
      version_number: '',
      type_of_application: '',
      system_source: '',
      vendor_name: '',
      vendor_email: '',
      vendor_phone_number: '',
      vendor_website: '',
      system_logo: '',
    },
    mode: 'onBlur',
  })

  const { handleSubmit, reset, watch, getValues } = methods
  const [currentStep, setCurrentStep] = useState(0)
  const [uploadedDocuments, setUploadedDocuments] = useState([])
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const { createCertificationSystem, isLoading, error } = useCertificationSystems()
  const { uploadFile } = useFileUpload()
  const navigate = useNavigate()

  const acknowledged = watch('acknowledgment_of_requirements')

  const onSubmit = async (data) => {
    if (currentStep === steps.length - 1) {
      // Validate required documents
      const requiredDocumentTypes = [
        'System Architecture',
        'Data Flow Diagrams',
        'Security Protocols',
      ]
      const missingDocuments = requiredDocumentTypes.filter(
        (type) =>
          !uploadedDocuments.some((doc) => doc.document_type === type && doc.status === 'success'),
      )

      if (missingDocuments.length > 0) {
        toastNotification(
          `Please upload all required documents: ${missingDocuments.join(', ')}`,
          'error',
        )
        return
      }

      try {
        const documentsToUpload = uploadedDocuments.filter(
          (doc) => doc.file && doc.file instanceof File,
        )

        const uploadPromises = documentsToUpload.map((doc) => {
          const fileType = doc.document_type === 'Other' ? 'Other' : doc.document_type
          return uploadFile(fileType, doc.file, () => {})
        })

        const uploadResults = await Promise.all(uploadPromises)

        const updatedUploadedDocuments = uploadedDocuments.map((doc, index) => {
          const uploadResult = documentsToUpload.includes(doc)
            ? uploadResults[documentsToUpload.indexOf(doc)]
            : null

          return uploadResult ? { ...doc, file_url: uploadResult.fileUrl } : doc
        })

        setUploadedDocuments(updatedUploadedDocuments)

        let systemLogoUrl = ''
        if (data.system_logo && data.system_logo instanceof File) {
          const logoUploadResult = await uploadFile('system_logo', data.system_logo, () => {})
          systemLogoUrl = logoUploadResult.fileUrl
        }

        const documentsArray = updatedUploadedDocuments.map((doc) => ({
          document_name: doc.document_name,
          document_type: doc.document_type,
          description: doc.description,
          file_url: doc.file_url,
        }))

        const finalValues = getValues()

        const transformedData = {
          ...finalValues,
          acknowledgment_of_requirements: finalValues.acknowledgment_of_requirements ? '1' : '0',
          system_logo: systemLogoUrl,
          documents: documentsArray,
          owned_by: getCookie('loggedInUserEmail'),
        }

        await createCertificationSystem(transformedData)
        toastNotification('Certification system created successfully!', 'success')
        reset()
        setUploadedDocuments([])
        setCurrentStep(currentStep + 1)
        setShowSuccessModal(true) // Show the success modal
      } catch (err) {
        console.error('Failed to create certification system:', err)
        toastNotification('Failed to create certification system and uploading of files', 'error')
      }
    }
  }

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
  }

  useEffect(() => {
    if (error) {
      toastNotification('Something went wrong', 'error')
    }
  }, [error])

  const handleCloseModal = () => {
    setShowSuccessModal(false)
    navigate('/certification')
  }

  return (
    <FormProvider {...methods}>
      <div className="w-full sm:w-5/6 md:w-5/6 lg:w-5/6 xl:w-5/6 mx-auto mt-2">
        <Stepper
          orientation="vertical"
          activeStep={currentStep}
          connectorStyleConfig={{
            activeColor: '#176BB1',
            completedColor: '#3b82f6',
            size: 2,
          }}
          styleConfig={{
            activeBgColor: '#176BB1',
            completedBgColor: '#176BB1',
            activeTextColor: '#FFFFFF',
          }}
        >
          {steps.map((step) => (
            <Step
              key={step.id}
              label={step.name}
              className="flex items-center justify-center !w-10 !h-10"
              onClick={() => {
                setCurrentStep(step.id)
              }}
            />
          ))}
        </Stepper>
      </div>

      {isLoading && (
        <CSpinner size="sm" variant="grow" style={{ width: '1.5rem', height: '1.5rem' }} />
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-2 mt-2 w-5/6 m-auto">
          {currentStep === 0 && <Requirementsandstandards />}
          {currentStep === 1 && <BasicSysteminformation />}
          {currentStep === 2 && (
            <DocumentsUpload
              uploadedDocuments={uploadedDocuments}
              setUploadedDocuments={setUploadedDocuments}
            />
          )}
          {currentStep === steps.length && (
            <div className="text-center">
              <h2 className="text-2xl font-semibold">Thank You!</h2>
              <p>Your certification system has been successfully created.</p>
            </div>
          )}
        </div>

        {currentStep < steps.length && (
          <div className="flex justify-between p-2 mt-2 w-5/6 m-auto">
            {currentStep > 0 && (
              <CButton
                color="primary w-auto"
                className="px-4"
                onClick={handleBack}
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                disabled={currentStep === 0}
              >
                Back
              </CButton>
            )}
            {currentStep < steps.length - 1 && (
              <CButton
                color="primary w-auto"
                className="px-4"
                onClick={handleNext}
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                disabled={currentStep === 0 && !acknowledged}
              >
                Next
              </CButton>
            )}
            {currentStep === steps.length - 1 && (
              <CButton
                color="primary w-auto"
                className="px-4 flex items-center justify-center"
                type="submit"
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                disabled={isLoading}
              >
                {isLoading && (
                  <CSpinner
                    size="sm"
                    variant="grow"
                    className="mr-2"
                    style={{ width: '1.5rem', height: '1.5rem' }}
                  />
                )}
                Finish
              </CButton>
            )}
          </div>
        )}
      </form>

      <CModal visible={showSuccessModal} onClose={handleCloseModal} backdrop="static">
        <CModalHeader>
          <CModalTitle className="flex items-center">
            <CheckCircle className="mr-2 text-green-500" /> You’re all set
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          Your request has been submitted successfully. You will receive a response within 3-5
          working days.
        </CModalBody>
        <CModalFooter>
          <CButton
            color="primary"
            style={{ backgroundColor: '#176BB1', border: '0px' }}
            onClick={handleCloseModal}
          >
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </FormProvider>
  )
}

export default StepIndicator
