import {
  CButton,
  CBadge,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CFormText,
  CTooltip,
} from '@coreui/react'
import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileAlt } from 'react-icons/fa'
import React, { forwardRef } from 'react'
import CIcon from '@coreui/icons-react'
import { cilInfo } from '@coreui/icons'
export const LabelInput = ({ label, info, children }) => {
  return (
    <div className="flex flex-col md:flex-row items-start mb-4">
      <CFormLabel className="w-full md:w-1/3 text-left mb-2 md:mb-0 font-bold flex align-middle">
        {label}
        {info && (
          <CTooltip
            content={info}
            placement="right"
            style={{ backgroundColor: '#4A90E2 !important', color: '#FFFFFF' }}
          >
            <span className="ml-2 cursor-pointer inline-flex items-center text-blue-500">
              <CIcon icon={cilInfo} size="sm" />
            </span>
          </CTooltip>
        )}
      </CFormLabel>

      <div className="w-full md:w-2/3">{children}</div>
    </div>
  )
}

export const InputWithIcon = forwardRef(({ icon: IconComponent, disabled, ...props }, ref) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <IconComponent className="w-5 h-5 text-gray-400" />
      </div>
      <CFormInput className="pl-10" disabled={disabled} ref={ref} {...props} />
    </div>
  )
})

export const getFileIcon = (fileName) => {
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
