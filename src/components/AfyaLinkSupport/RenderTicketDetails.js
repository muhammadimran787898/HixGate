import React from 'react'

import { Ticket, Calendar, Clock, AlertCircle, CheckCircle, User, FileText } from 'lucide-react'
import { getStatusColor } from '@src/utils/GetStatusColor'
import { formatDate, formatDateSimple } from '@src/utils/FormatDate'

const RenderTicketDetails = ({ selectedTicket }) => {
  if (!selectedTicket) return null

  const statusColor = getStatusColor(selectedTicket.status)
  return (
    <div className="p-4">
      <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center">
        <Ticket className="mr-2" size={24} />
        Ticket {selectedTicket.name} Details
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <p className="flex items-center text-gray-700">
            <User className="mr-2" size={18} />
            <strong className="mr-2">Ticket ID:</strong> {selectedTicket.name}
          </p>
          <p className="flex items-center text-gray-700">
            <FileText className="mr-2" size={18} />
            <strong className="mr-2">Subject:</strong> {selectedTicket.subject}
          </p>
          <p className="flex items-center">
            <AlertCircle className="mr-2" size={18} />
            <strong className="mr-2">Status:</strong>
            <span className={`font-semibold px-2 py-1 rounded-full ${statusColor}`}>
              {selectedTicket.status}
            </span>
          </p>
          <p className="flex items-center text-gray-700">
            <CheckCircle className="mr-2" size={18} />
            <strong className="mr-2">Priority:</strong> {selectedTicket.priority}
          </p>
        </div>
        <div className="space-y-4">
          <p className="flex items-center text-gray-700">
            <Clock className="mr-2" size={18} />
            <strong className="mr-2">SLA:</strong> {selectedTicket.sla}
          </p>
          <p className="flex items-center text-gray-700">
            <AlertCircle className="mr-2" size={18} />
            <strong className="mr-2">Agreement Status:</strong> {selectedTicket.agreement_status}
          </p>
          <p className="flex items-center text-gray-700">
            <Calendar className="mr-2" size={18} />
            <strong className="mr-2">Created On:</strong> {formatDate(selectedTicket.creation)}
          </p>
        </div>
      </div>
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-700">
          <strong className="mr-2">Description:</strong> {selectedTicket.description}
        </p>
      </div>
      {selectedTicket.resolution_details && (
        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200 shadow-sm">
          <h5 className="text-sm font-semibold text-green-700 flex items-center mb-3">
            <CheckCircle size={18} className="mr-2" />
            Resolution
          </h5>
          <div
            className="text-sm text-gray-700 mb-2 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: selectedTicket.resolution_details }}
          />
          <p className="text-xs text-gray-500 italic">
            Resolved on: {formatDateSimple(selectedTicket.resolution_date)}
          </p>
        </div>
      )}
    </div>
  )
}

export default RenderTicketDetails
