import React from 'react'
import FileUploader from '../FileUpload/FileUploader'

const FileUploaderPage = () => {
  return (
    <div>
      <FileUploader
        label="System Architecture Document"
        accept=".pdf,.doc,.docx,.png"
        fieldname="security_protocols"
        doctype="HIE Compliant System"
        description="Upload system architecture documentation (PDF or Word format)"
        onUploadSuccess={(fileUrl) => {
          console.log('File uploaded:', fileUrl)
          // Update form state here
        }}
        onUploadError={(error) => {
          console.error('Upload failed:', error)
          // Handle error here
        }}
      />
    </div>
  )
}

export default FileUploaderPage
