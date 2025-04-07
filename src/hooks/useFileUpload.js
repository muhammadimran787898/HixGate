import { useState } from 'react'
import { fileUploaderAPI } from '@src/api/uploadFilesApi'
import { extractResponseError } from '@src/utils/ExractErrors'

const useFileUpload = () => {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const uploadFile = async (file_type, file, onProgress) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('file_type', file_type)

    try {
      const response = await fileUploaderAPI(formData)

      if (response.data && response.data.message && response.data.message.file_url) {
        const fileUrlParts = response.data.message.file_url.split('/')
        const fileNameWithExtension = fileUrlParts[fileUrlParts.length - 1]
        const uploadedFile = {
          filename: fileNameWithExtension,
          fileUrl: response.data.message.file_url,
          size: file.size,
        }
        return uploadedFile
      } else {
        throw new Error(
          (response.data && response.data.message && response.data.message.message) ||
            'Upload failed',
        )
      }
    } catch (err) {
      const errorMessage = extractResponseError(err)
      toastNotification(`Failed to upload file: ${errorMessage}`, 'error')
      setError('Upload failed. Please try again.')
      throw err
    }
  }

  const uploadMultipleFiles = async (filesToUpload) => {
    setLoading(true)
    setError(null)
    try {
      const uploadPromises = filesToUpload.map(({ fileType, file }) => uploadFile(fileType, file))
      const results = await Promise.all(uploadPromises)
      setLoading(false)
      return results
    } catch (err) {
      setLoading(false)
      const errorMessage = extractResponseError(err)
      toastNotification(`Failed to upload files: ${errorMessage}`, 'error')
      throw errorMessage ?? err
    }
  }

  const deleteFile = async (filePath) => {
    // Handle file deletion if needed
  }

  return {
    uploadFile,
    uploadMultipleFiles,
    deleteFile,
    error,
    setError,
    loading,
  }
}

export default useFileUpload
