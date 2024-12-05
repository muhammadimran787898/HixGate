// import { useState } from 'react'
// import axiosInstance as axios from 'axios'

// const useFileUpload = () => {
//   const [error, setError] = useState(null)

//   const uploadFile = async (fieldname, doctype, docname, file, onProgress) => {
//     const formData = new FormData()
//     formData.append('file', file)
//     formData.append('doctype', doctype)
//     formData.append('fieldname', fieldname)
//     formData.append('docname', docname)

//     try {
//       const response = await axios.post('/api/upload', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         onUploadProgress: (progressEvent) => {
//           const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
//           if (onProgress) {
//             onProgress(percentCompleted)
//           }
//         },
//       })
//       if (response.status === 200 && response.data.status === 'success' && response.data.file_url) {
//         const fileUrlParts = response.data.file_url.split('/')
//         const fileNameWithExtension = fileUrlParts[fileUrlParts.length - 1]
//         const uploadedFile = {
//           system: docname, // Assuming docname represents the system name
//           filename: fileNameWithExtension,
//           fileUrl: response.data.file_url,
//           size: file.size, // Including file size
//         }
//         return uploadedFile
//       } else {
//         throw new Error(response.data.message || 'Upload failed')
//       }
//     } catch (err) {
//       setError('Upload failed. Please try again.')
//       throw err
//     }
//   }

//   const deleteFile = async (filePath) => {
//     try {
//       await axios.delete('/api/delete', { data: { filePath } })
//     } catch (err) {
//       setError('Failed to delete file. Please try again.')
//       throw err
//     }
//   }

//   return {
//     uploadFile,
//     deleteFile,
//     error,
//     setError,
//   }
// }

// export default useFileUpload

import { useState } from 'react'
import { default as axios } from '@src/services/axiosInstance'

const useFileUpload = () => {
  const [error, setError] = useState(null)

  const shouldFail = false

  const uploadFile = async (fieldname, doctype, docname, file, onProgress) => {
    return new Promise((resolve, reject) => {
      const uploadDuration = 2000

      let progress = 0
      const progressInterval = 100
      const progressIncrement = 100 / (uploadDuration / progressInterval)

      const interval = setInterval(() => {
        progress += progressIncrement
        if (progress > 100) progress = 100
        onProgress(Math.round(progress))
      }, progressInterval)

      setTimeout(() => {
        clearInterval(interval)
        if (shouldFail) {
          setError('Simulated upload failure.')
          reject(new Error('Simulated upload failure.'))
        } else {
          const simulatedResponse = {
            status: 'success',
            file_url: `https://hiecastle.com/uploads/${encodeURIComponent(file.name)}`,
            message: 'File uploaded successfully.',
          }

          const fileUrlParts = simulatedResponse.file_url.split('/')
          const fileNameWithExtension = fileUrlParts[fileUrlParts.length - 1]
          const uploadedFile = {
            system: docname,
            filename: fileNameWithExtension,
            fileUrl: simulatedResponse.file_url,
            size: file.size,
          }

          resolve(uploadedFile)
        }
      }, uploadDuration)
    })
  }

  const deleteFile = async (filePath) => {
    return new Promise((resolve, reject) => {
      const deleteDuration = 1000

      setTimeout(() => {
        if (shouldFail) {
          setError('Simulated deletion failure.')
          reject(new Error('Simulated deletion failure.'))
        } else {
          resolve()
        }
      }, deleteDuration)
    })
  }

  return {
    uploadFile,
    deleteFile,
    error,
    setError,
  }
}

export default useFileUpload
