import React from 'react'
import { useDropzone } from 'react-dropzone'

const FileUpload = ({
  onFileSelected,
  accept = '*/*',
  multiple = false,
  label = 'Click to upload',
  description = '',
}) => {
  const { getRootProps, getInputProps } = useDropzone({
    accept: accept,
    multiple: multiple,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onFileSelected(acceptedFiles[0])
      }
    },
  })

  return (
    <div
      {...getRootProps()}
      className={`flex flex-col justify-center items-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 cursor-pointer`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col w-full">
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
  )
}

export default FileUpload
