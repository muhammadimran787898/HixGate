import React, { useState, useEffect } from 'react'
import {
  CCard,
  CCardHeader,
  CCardBody,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CForm,
  CFormInput,
  CFormTextarea,
  CAlert,
  CSpinner,
  CFormSelect,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilInfo } from '@coreui/icons'
import { useAtom } from 'jotai'
import { useForm } from 'react-hook-form'
import { useFrappeCreateDoc, useFrappeGetDocList } from 'frappe-react-sdk'

import { getCookie } from '@src/utils/CookieUtils'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'
import { useCreateNewTicket } from './CreateNewTicket'
import { useFetchTicketsPerUser } from './FetchTicketsByUser'
import RenderTicketDetails from './RenderTicketDetails'
import { getStatusColor } from '@src/utils/GetStatusColor'
import { Tag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { authAtoms } from '@src/state/atoms/index'
import { allTicketsByUserAtom } from '../atoms/Atoms'
// import { allTicketsAtom, allTicketsByUserAtom } from '../atoms/Atoms'

const AfyaLinkSupport = () => {
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [allTicketsByUser, setAllTicketsByUser] = useAtom(allTicketsByUserAtom)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showNewTicketModal, setShowNewTicketModal] = useState(false)
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const userEmail = getCookie('loggedInUserEmail')
  const { loggedInUsername } = authAtoms
  const userName = capitalizeFirstLetter(getCookie('loggedInUsername'))
  const { createNewTicket, submitStatus, isLoading: isCreatingTicket } = useCreateNewTicket()
  const navigate = useNavigate()
  const {
    fetchTicketsByUser,
    allTicketsByUser: allTicketsfromFetch,
    isLoading: isFetchingTickets,
  } = useFetchTicketsPerUser()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  // console.log(allTicketsByUser)
  const onSubmit = async (data) => {
    const newTicketData = {
      subject: data.subject,
      description: data.description,
      raised_by: userEmail,
      ticket_type: data.ticket_type,
      agent_group: import.meta.env.VITE_GLOBAL_HELPDESK_AGENT_GROUP,
    }

    const createdTicket = await createNewTicket(newTicketData)
    console.log('createdTicket', createdTicket)
    if (createdTicket) {
      console.log('createdTicket', createdTicket)
      await fetchTicketsByUser()
      console.log('Modal state before closing:', showNewTicketModal)
      setShowNewTicketModal(false)
      console.log('Modal state after closing:', showNewTicketModal)
      reset()
    }
  }

  return (
    <div className="w-full">
      {showInfoAlert && (
        <CAlert
          color="info"
          variant="outline"
          className="d-flex align-items-center mb-1 position-relative bg-blue-200 b-l-4 border-blue-400"
          onClick={() => setShowInfoAlert(false)}
        >
          <CIcon icon={cilInfo} className="flex-shrink-0 me-3" width={24} height={24} />
          <div className="fs-6">
            Here, you can view and manage your support tickets for the AFYALINK Developer Portal.
          </div>
        </CAlert>
      )}
      <CCard className="mb-4">
        <CCardHeader className="flex items-center justify-between">
          <div className="flex items-center">
            <strong className="text-lg">Your Tickets</strong>
            {!showInfoAlert && (
              <CIcon
                icon={cilInfo}
                className="ms-2 text-xl cursor-pointer text-blue-200"
                onClick={() => setShowInfoAlert(true)}
              />
            )}
          </div>
          <div className="text-white">
            <div className="flex">
              <button
                className="ml-3 px-2 py-2 w-full min-w-[100px] bg-[#176BB1] rounded border-1 border-[#176BB1] hover:bg-white hover:text-[#176BB1] !important transition-all duration-300 ease-in-out"
                onClick={() => setShowNewTicketModal(true)}
              >
                {isCreatingTicket ? (
                  <CSpinner
                    size="sm"
                    variant="grow"
                    style={{ width: '1.5rem', height: '1.5rem' }}
                  />
                ) : (
                  'New Ticket'
                )}
              </button>
            </div>
          </div>
        </CCardHeader>

        <CCardBody className="">
          {isFetchingTickets ? (
            <div className="flex flex-col items-center justify-center h-64">
              <CSpinner
                size="sm"
                variant="grow"
                className="mb-3"
                style={{ width: '1.5rem', height: '1.5rem' }}
              />
              <p className="text-md font-semibold">Loading Data...</p>
            </div>
          ) : (
            <CTable hover responsive className="shadow-sm">
              <CTableHead>
                <CTableRow className="bg-light">
                  <CTableHeaderCell scope="col">Ticket ID</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Category</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Subject</CTableHeaderCell>
                  <CTableHeaderCell scope="col" className="text-center">
                    Priority
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" className="text-center">
                    Created On
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" className="text-center">
                    Status
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" className="text-center">
                    Details
                  </CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {allTicketsfromFetch && allTicketsfromFetch.length > 0 ? (
                  allTicketsfromFetch.map((ticket, index) => (
                    <CTableRow
                      key={index}
                      className="cursor-pointer transition-all duration-300 hover:bg-gray-200"
                    >
                      <CTableDataCell>
                        <span className="text-[#176BB1] text-center">{ticket.name}</span>
                      </CTableDataCell>
                      <CTableDataCell>
                        {/* <Tag size={14} className="mr-1" /> */}
                        <span className="text-[#176BB1]">{ticket.ticket_type}</span>
                      </CTableDataCell>
                      <CTableDataCell>
                        <span className="py-1 rounded-md text-sm">{ticket.subject}</span>
                      </CTableDataCell>

                      <CTableDataCell className="text-center">
                        <span className="text-center">{ticket.priority}</span>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <span className="text-center">{formatDate(ticket.creation)}</span>
                      </CTableDataCell>
                      <CTableDataCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium flex items-center justify-center ${getStatusColor(ticket.status)}`}
                        >
                          <span
                            className="w-2 h-2 mr-1.5 rounded-full"
                            style={{ backgroundColor: 'currentColor' }}
                          ></span>
                          {capitalizeFirstLetter(ticket.status)}
                        </span>
                      </CTableDataCell>
                      <CTableDataCell className="text-center">
                        <span
                          className="bg-[#176BB1] text-white px-2 py-1 rounded-md text-sm cursor-pointer"
                          onClick={() => {
                            setSelectedTicket(ticket)
                            // setShowDetailsModal(true)
                            navigate(`/support/${ticket.name}`)
                          }}
                        >
                          View
                        </span>
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="6" className="text-center py-4">
                      No tickets available
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          )}
        </CCardBody>

        {/* Ticket Details Modal */}
        <CModal visible={showDetailsModal} onClose={() => setShowDetailsModal(false)} size="lg">
          <CModalHeader closeButton>
            <CModalTitle>Ticket Details</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <RenderTicketDetails selectedTicket={selectedTicket} />
          </CModalBody>
        </CModal>

        {/* New Ticket Modal */}
        <CModal visible={showNewTicketModal} onClose={() => setShowNewTicketModal(false)} size="lg">
          <CModalHeader closeButton>
            <CModalTitle>Raise a New Ticket</CModalTitle>
          </CModalHeader>

          <CModalBody>
            {submitStatus && (
              <CAlert color={submitStatus.type} className="mb-4">
                {submitStatus.message}
              </CAlert>
            )}

            <CForm onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg overflow-hidden">
                <div className="p-4">
                  <p className="text-gray-700">
                    Feel free to raise any issues or ask questions and our team will get back to you
                    as soon as possible.
                    {/* <span className=" text-red-600"> Please remember:</span> */}
                  </p>
                  {/* <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                    <li>
                      Do not post any personal or private information (e.g., API keys, passwords)
                    </li>
                  </ul> */}
                </div>
              </div>
              <CFormInput
                type="text"
                id="subject"
                label="Subject"
                {...register('subject', { required: 'Subject is required' })}
                invalid={!!errors.subject}
                feedback={errors.subject?.message}
              />
              <CFormSelect
                id="ticket_type"
                label="Category"
                {...register('ticket_type', { required: 'Category is required' })}
                invalid={!!errors.ticket_type}
                feedback={errors.ticket_type?.message}
              >
                <option value="">Select a category</option>
                <option value="API Usage">API Usage</option>
                <option value="Integration">Integration</option>
                <option value="Troubleshooting">Troubleshooting</option>
                <option value="Feature Request">Feature Request</option>
                <option value="General Discussion">General Discussion</option>
              </CFormSelect>
              <CFormTextarea
                id="description"
                label="Description"
                rows="4"
                {...register('description', { required: 'Description is required' })}
                invalid={!!errors.description}
                feedback={errors.description?.message}
              />

              <div className="text-center">
                <CButton
                  type="submit"
                  color="primary"
                  className="w-full mt-4 px-4 py-2"
                  style={{ backgroundColor: '#176BB1', border: '0px' }}
                  disabled={isCreatingTicket}
                >
                  {isCreatingTicket ? 'Submitting...' : 'Raise a ticket'}
                </CButton>
              </div>
            </CForm>
          </CModalBody>
        </CModal>
      </CCard>
    </div>
  )
}

export default AfyaLinkSupport

// [
//   {
//     name: 22,
//     owner: 'britishsamanth@mail.com',
//     creation: '2024-09-22 15:15:00.668797',
//     modified: '2024-09-22 16:25:53.918035',
//     modified_by: 'Administrator',
//     docstatus: 0,
//     idx: 0,
//     subject: '02 Request for new HMIS UAT credentials',
//     raised_by: 'britishsamanth@mail.com',
//     status: 'Open',
//     priority: 'Medium',
//     ticket_type: 'HIE UAT CREDENTIALS',
//     agent_group: null,
//     ticket_split_from: null,
//     description: '02 Request for new HMIS UAT credentials',
//     template: null,
//     sla: 'Default',
//     response_by: '2024-09-24 15:15:00.747752',
//     agreement_status: 'First Response Due',
//     resolution_by: '2024-09-26 15:15:00.747752',
//     service_level_agreement_creation: '2024-09-22 15:15:00.747752',
//     on_hold_since: null,
//     total_hold_time: null,
//     first_response_time: null,
//     first_responded_on: null,
//     avg_response_time: null,
//     resolution_details: '<div class="ql-editor read-mode"><p>This is a test resolution</p></div>',
//     opening_date: '2024-09-22',
//     opening_time: '15:15:0.668006',
//     resolution_date: null,
//     resolution_time: null,
//     user_resolution_time: null,
//     contact: null,
//     customer: null,
//     email_account: null,
//     via_customer_portal: 0,
//     attachment: null,
//     content_type: null,
//     feedback_rating: 0,
//     feedback_text: null,
//     feedback: null,
//     feedback_extra: null,
//   }
// ]

// try {
//   const response = await createDoc('HD Ticket', {
//     subject: data.subject,
//     description: data.description,
//     raised_by: userEmail,
//     ticket_type: data.ticket_type,
//     agent_group: 'HIE UAT CREDENTIALS',
//   })
//   setSubmitStatus({ type: 'success', message: 'Ticket created successfully!' })
//   mutate()
//   reset()
//   setShowNewTicketModal(false)
// } catch (err) {
//   console.error('Error creating ticket:', err)
//   setSubmitStatus({ type: 'danger', message: 'Failed to create ticket. Please try again.' })
// }
