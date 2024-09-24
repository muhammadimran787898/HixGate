import React from 'react'
import { CCard, CCardBody } from '@coreui/react'
import { Calendar, AlertCircle, Tag, CheckCircle } from 'lucide-react'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const formatDate = (dateString) => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }
  return new Date(dateString).toLocaleString('en-US', options)
}

const ForumTicketCard = ({ ticket }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'open':
        return 'text-yellow-500 bg-yellow-100'
      case 'in review':
        return 'text-blue-500 bg-blue-100'
      case 'closed':
        return 'text-green-500 bg-green-100'
      default:
        return 'text-gray-500 bg-gray-100'
    }
  }

  const statusColor = getStatusColor(ticket.status)

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getRandomColor = () => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-yellow-500', 'bg-purple-500']
    return colors[Math.floor(Math.random() * colors.length)]
  }

  const avatarColor = getRandomColor()
  const userInitials = getInitials(ticket.raised_by.split('@')[0])

  return (
    <CCard className="mb-4 shadow-sm">
      <CCardBody className="p-4">
        <div className="flex items-start mb-4">
          <div
            className={`flex-shrink-0 w-10 h-10 ${avatarColor} rounded-full flex items-center justify-center text-white font-bold mr-3`}
          >
            {userInitials}
          </div>
          <div className="flex-grow">
            <h3 className="text-lg font-semibold text-gray-800">
              {capitalizeFirstLetter(ticket.raised_by.split('@')[0])}
            </h3>
            <p className="text-sm text-gray-500">posted {formatDate(ticket.creation)}</p>
          </div>
          <span className={`ml-auto px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
            {ticket.status}
          </span>
        </div>
        <h4 className="text-md font-medium text-gray-700 mb-2">{ticket.subject}</h4>
        <div
          className="text-sm text-gray-700"
          dangerouslySetInnerHTML={{ __html: ticket.description }}
        />
        {/* <p className="text-sm text-gray-600 mb-3" >{ticket.description}</p> */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
          <div className="flex items-center">
            <Calendar size={14} className="mr-1" />
            {formatDate(ticket.creation)}
          </div>
          <div className="flex items-center">
            <Tag size={14} className="mr-1" />
            {ticket.ticket_type}
          </div>
          {/* <div className="flex items-center">
            <AlertCircle size={14} className="mr-1" />
            Priority: {ticket.priority}
          </div> */}
        </div>
        {ticket.resolution_details && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <h5 className="text-sm font-semibold text-green-700 flex items-center mb-2">
              <CheckCircle size={16} className="mr-2" />
              Resolution
            </h5>
            <div
              className="text-sm text-gray-700"
              dangerouslySetInnerHTML={{ __html: ticket.resolution_details }}
            />
          </div>
        )}
      </CCardBody>
    </CCard>
  )
}

export default ForumTicketCard
