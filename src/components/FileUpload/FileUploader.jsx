// components/FileUploader.tsx
import React, { useState } from 'react'
import { fileUploaderAPI } from '@src/api/uploadFilesApi'

const FileUploader = ({
  label = 'Upload File',
  accept = '*/*',
  fieldname,
  doctype,
  onUploadSuccess,
  onUploadError,
  description = '',
}) => {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    setFileName(file.name)
    setIsUploading(true)
    setError('')
    setUploadProgress(0)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('doctype', doctype)
    formData.append('fieldname', fieldname)
    formData.append('docname', 'System J')

    try {
      const response = await fileUploaderAPI(formData, (progress) => {
        setUploadProgress(progress)
      })

      if (response?.data?.message?.file_url) {
        onUploadSuccess?.(response.data.message.file_url)
        setFileName(file.name)
      } else {
        throw new Error(response?.data?.message?.message || 'Upload failed')
      }
    } catch (err) {
      setError('Upload failed. Please try again.')
      // setError(err)
      onUploadError?.(err)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="w-full">
      {/* Label */}
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>

      {/* Description if provided */}
      {description && <p className="text-sm text-gray-500 mb-2">{description}</p>}

      {/* Upload Button */}
      <div className="flex items-center justify-center w-full">
        <label className="flex flex-col w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:bg-gray-50">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {!isUploading && !fileName && (
              <>
                <svg
                  className="w-8 h-8 mb-4 text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
              </>
            )}

            {/* Show file name if uploaded */}
            {fileName && !isUploading && (
              <div className="flex items-center gap-2 text-gray-500">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm">{fileName}</span>
              </div>
            )}

            {/* Progress bar while uploading */}
            {isUploading && (
              <div className="w-full px-4">
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                        Uploading
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold inline-block text-blue-600">
                        {uploadProgress}%
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                    <div
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
          <input
            type="file"
            className="hidden"
            accept={accept}
            onChange={handleFileUpload}
            disabled={isUploading}
          />
        </label>
      </div>
    </div>
  )
}

export default FileUploader
