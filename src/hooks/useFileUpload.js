import { useState, useEffect } from 'react'
import { getFilesAPI, fileUploaderAPI, deleteFileAPI } from '@src/api/uploadFilesApi'

const useFileUpload = ({ fieldname, doctype, docname }) => {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const existingFiles = await getFilesAPI({ fieldname, doctype, docname })
        setUploadedFiles(existingFiles)
      } catch (err) {
        setError('Failed to fetch existing files.')
        console.error(err)
      }
    }

    fetchFiles()
  }, [fieldname, doctype, docname])

  const uploadFile = async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('doctype', doctype)
    formData.append('fieldname', fieldname)
    formData.append('docname', docname)

    try {
      const response = await fileUploaderAPI(formData)
      if (response?.status === 'success' && response?.file_url) {
        const fileUrlParts = response.file_url.split('/')
        const fileNameWithExtension = fileUrlParts[fileUrlParts.length - 1]
        const uploadedFile = {
          name: fileNameWithExtension,
          size: file.size,
          path: response.file_url,
        }
        setUploadedFiles((prevUploaded) => [...prevUploaded, uploadedFile])
        return uploadedFile
      } else {
        throw new Error(response?.message || 'Upload failed')
      }
    } catch (err) {
      setError('Upload failed. Please try again.')
      throw err
    }
  }

  const deleteFile = async (fileName, filePath) => {
    try {
      await deleteFileAPI(filePath)
      setUploadedFiles((prevUploaded) => prevUploaded.filter((file) => file.name !== fileName))
    } catch (err) {
      setError('Failed to delete file. Please try again.')
      throw err
    }
  }

  return {
    uploadedFiles,
    error,
    uploadFile,
    deleteFile,
    setError,
  }
}

export default useFileUpload
