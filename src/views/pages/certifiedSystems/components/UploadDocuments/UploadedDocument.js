import React from 'react'
import { CButton } from '@coreui/react'
import { ArrowDownToLine, Trash2 } from 'lucide-react'

const UploadedDocument = ({ doc, onDownload, onDelete }) => {
  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{doc.document_type}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{doc.description}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        {doc.status === 'uploading' && (
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`bg-blue-600 h-2.5 rounded-full transition-all duration-500`}
              style={{ width: `${doc.progress}%` }}
            ></div>
          </div>
        )}
        {doc.status === 'success' && (
          <span className="text-green-600 font-medium">Successfully Uploaded</span>
        )}
        {doc.status === 'failed' && <span className="text-red-600 font-medium">Failed Upload</span>}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm flex space-x-2">
        <CButton onClick={() => onDownload(doc.fileUrl)} disabled={doc.status !== 'success'}>
          <ArrowDownToLine className="mr-1" />
        </CButton>
        <CButton onClick={() => onDelete(doc.systemType)} disabled={doc.status !== 'success'}>
          <Trash2 className="mr-1" />
        </CButton>
      </td>
    </tr>
  )
}

export default UploadedDocument
