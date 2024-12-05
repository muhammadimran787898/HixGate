import { Trash2, Pencil } from 'lucide-react'

export default function DocumentStatusTable() {
  const documents = [
    { type: 'System Architecture', status: 'Successfully Uploaded' },
    { type: 'Data flow diagram', status: 'Successfully Uploaded' },
    { type: 'Security Protocols', status: 'Failed Upload' },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto">
      <table className="w-full border border-blue-200 rounded-lg overflow-hidden">
        <thead className="text-[#475466]">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium ">Document Type</th>
            <th className="px-6 py-3 text-left text-sm font-medium ">Status</th>
            <th className="px-6 py-3 text-right text-sm font-medium "></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {documents.map((doc, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{doc.type}</td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex px-2 py-1 text-sm rounded-md ${
                    doc.status === 'Successfully Uploaded'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {doc.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right space-x-3">
                <button
                  className="text-gray-500 hover:text-gray-700 inline-flex items-center"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  className="text-gray-500 hover:text-gray-700 inline-flex items-center"
                  aria-label="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
