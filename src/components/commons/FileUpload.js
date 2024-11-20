import React, { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import CIcon from '@coreui/icons-react'
import { cilCheckCircle, cilTrash, cilWarning } from '@coreui/icons'
import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileAlt } from 'react-icons/fa'
import UploadSvg from '../../assets/images/fileupload.svg'
import useFileUpload from '@src/hooks/useFileUpload'

const FileUpload = ({
  label = 'Click to upload',
  accept = '*/*',
  fieldname,
  doctype,
  docname,
  description = '',
  multiple = true,
}) => {
  const [files, setFiles] = useState([])
  const [uploadProgress, setUploadProgress] = useState({})
  const [hoveredFileName, setHoveredFileName] = useState(null)
  const [progressControllers, setProgressControllers] = useState({})

  const { uploadedFiles, error, uploadFile, deleteFile, setError } = useFileUpload({
    fieldname,
    doctype,
    docname,
  })

  const { getRootProps, getInputProps } = useDropzone({
    accept: accept,
    multiple: multiple,
    onDrop: (acceptedFiles) => {
      setError(null)
      acceptedFiles.forEach((file) => {
        handleFileUpload(file)
      })
    },
  })

  const simulateProgress = (fileName, onComplete) => {
    let progress = 0
    let interval

    const startIncreasingTo50 = () => {
      interval = setInterval(() => {
        progress += 2
        if (progress >= 50) {
          progress = 50
          clearInterval(interval)
          onComplete() // Proceed to API call
        }
        setUploadProgress((prevProgress) => ({
          ...prevProgress,
          [fileName]: { progress, isError: false },
        }))
      }, 50)
    }

    const continueIncreasingTo100 = () => {
      interval = setInterval(() => {
        progress += 2
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          // Upload successful
          setFiles((prevFiles) => prevFiles.filter((f) => f.name !== fileName))
          setUploadProgress((prevProgress) => {
            const newProgress = { ...prevProgress }
            delete newProgress[fileName]
            return newProgress
          })
        } else {
          setUploadProgress((prevProgress) => ({
            ...prevProgress,
            [fileName]: { progress, isError: false },
          }))
        }
      }, 50)
    }

    const startDecreasingTo0 = () => {
      clearInterval(interval)
      interval = setInterval(() => {
        progress -= 2
        if (progress <= 0) {
          progress = 0
          clearInterval(interval)
          setUploadProgress((prevProgress) => ({
            ...prevProgress,
            [fileName]: { progress, isError: true },
          }))
        } else {
          setUploadProgress((prevProgress) => ({
            ...prevProgress,
            [fileName]: { progress, isError: true },
          }))
        }
      }, 50)
    }

    const cancel = () => {
      clearInterval(interval)
      setFiles((prevFiles) => prevFiles.filter((f) => f.name !== fileName))
      setUploadProgress((prevProgress) => {
        const newProgress = { ...prevProgress }
        delete newProgress[fileName]
        return newProgress
      })
    }

    startIncreasingTo50()

    return {
      continueIncreasingTo100,
      startDecreasingTo0,
      cancel,
    }
  }

  const handleFileUpload = (file) => {
    // If the file is already in the list, remove it before re-uploading
    setFiles((prevFiles) => [...prevFiles.filter((f) => f.name !== file.name), file])
    setUploadProgress((prevProgress) => ({
      ...prevProgress,
      [file.name]: { progress: 0, isError: false },
    }))

    const progressController = simulateProgress(file.name, async () => {
      try {
        await uploadFile(file)
        progressController.continueIncreasingTo100()
      } catch (err) {
        setError('Upload failed. Please try again.')
        progressController.startDecreasingTo0()
      } finally {
        setProgressControllers((prevControllers) => {
          const newControllers = { ...prevControllers }
          delete newControllers[file.name]
          return newControllers
        })
      }
    })

    setProgressControllers((prevControllers) => ({
      ...prevControllers,
      [file.name]: progressController,
    }))
  }

  const handleDelete = (fileName, filePath) => {
    deleteFile(fileName, filePath).catch((err) => {
      console.error(err)
    })
  }

  const removeFile = (fileName) => {
    const progressController = progressControllers[fileName]
    if (progressController) {
      progressController.cancel()
    }
    setProgressControllers((prevControllers) => {
      const newControllers = { ...prevControllers }
      delete newControllers[fileName]
      return newControllers
    })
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

  return (
    <div className="flex flex-col mt-8 w-full">
      <div
        {...getRootProps()}
        className="flex flex-col justify-center items-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 cursor-pointer"
      >
        <input {...getInputProps()} className="hidden" />
        <div className="flex flex-col w-full">
          <img
            src={UploadSvg}
            alt="Upload"
            className="object-contain self-center w-10 h-10 rounded"
          />
          <div className="flex flex-col mt-3 w-full">
            <div className="flex flex-wrap gap-1 justify-center items-start w-full text-sm leading-none">
              <div className="gap-2 self-stretch font-semibold text-sky-600">
                {label} <span className="font-normal text-black">or drag and drop</span>
              </div>
            </div>
            {description && (
              <div className="mt-1 text-xs text-center text-slate-600">{description}</div>
            )}
          </div>
        </div>
      </div>

      {files.map((file) => {
        if (!file || !file.name) return null
        const fileProgress = uploadProgress[file.name] || { progress: 0, isError: false }
        const progressValue = fileProgress.progress
        const isError = fileProgress.isError
        return (
          <div key={file.name} className="flex flex-col mt-4 w-full">
            <div className="flex items-start p-4 w-full bg-white rounded-xl border border-gray-200 relative">
              <div className="flex items-start gap-3 w-full">
                {getFileIcon(file.name)}
                <div className="flex flex-col flex-1">
                  <div className="text-sm font-medium text-slate-700">{file.name}</div>
                  <div className="text-xs text-slate-600">{(file.size / 1024).toFixed(2)} KB</div>
                  <div className="flex items-center mt-1 w-full">
                    <div className="flex flex-1 h-2 bg-gray-200 rounded">
                      <div
                        className={`h-2 rounded transition-all ${
                          isError ? 'bg-red-600' : 'bg-sky-600'
                        }`}
                        style={{ width: `${progressValue}%` }}
                      ></div>
                    </div>
                    <span className="ml-2 text-sm font-medium text-slate-700">
                      {Math.round(progressValue)}%
                    </span>
                  </div>
                  {isError && (
                    <div className="flex items-center mt-2">
                      <CIcon icon={cilWarning} className="text-red-600 mr-2" />
                      <span className="text-red-600 text-sm">Upload failed. Please try again.</span>
                    </div>
                  )}
                </div>
              </div>
              {isError ? (
                <button
                  onClick={() => handleFileUpload(file)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-sky-600"
                >
                  ↻
                </button>
              ) : (
                <button
                  onClick={() => removeFile(file.name)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-red-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )
      })}

      {/* Show already existing file uploaded */}
      {uploadedFiles.map((file) => {
        if (!file || !file.name || !file.path) return null
        const isHovered = hoveredFileName === file.name
        return (
          <div key={file.name} className="flex flex-col mt-4 w-full">
            <div
              className="flex items-start p-4 w-full bg-white rounded-xl border border-gray-200 relative"
              onMouseEnter={() => setHoveredFileName(file.name)}
              onMouseLeave={() => setHoveredFileName(null)}
            >
              <div className="flex items-start gap-3 w-full">
                {getFileIcon(file.name)}
                <div className="flex flex-col flex-1">
                  <div className="text-sm font-medium text-slate-700">
                    <a
                      href={file.path}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      {file.name}
                    </a>
                  </div>
                  <div className="text-xs text-slate-600">{(file.size / 1024).toFixed(2)} KB</div>
                </div>
              </div>
              {isHovered ? (
                <button
                  onClick={() => handleDelete(file.name, file.path)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-red-600"
                >
                  <CIcon icon={cilTrash} size="xl" className="text-danger" />
                </button>
              ) : (
                <CIcon
                  icon={cilCheckCircle}
                  size="xl"
                  className="text-success absolute top-4 right-4"
                />
              )}
            </div>
          </div>
        )
      })}

      {/* {error && (
        <div className="mt-2 text-red-600 flex items-center">
          <CIcon icon={cilWarning} className="mr-2" />
          {error}
        </div>
      )} */}
    </div>
  )
}

export default FileUpload
