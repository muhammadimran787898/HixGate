import React, { useState, useEffect } from 'react'
import {
  CCard,
  CCardBody,
  CButton,
  CForm,
  CFormInput,
  CFormTextarea,
  CAlert,
  CSpinner,
} from '@coreui/react'
import {
  Ticket,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  User,
  FileText,
  Settings,
} from 'lucide-react'
import { globalUserBoardingPassesAtom } from '../atoms/Atoms'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import 'tailwindcss/tailwind.css'
import { useFrappeCreateDoc, useFrappeGetDocList } from 'frappe-react-sdk'
import { getCookie } from '../Cookies'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const AfyaLinkSupport = ({ currentStep, setCurrentStep }) => {
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [hasUATPass, setHasUATPass] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [existingTicket, setExistingTicket] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const { createDoc, loading: createLoading, error: createError } = useFrappeCreateDoc()
  const userEmail = getCookie('loggedInUserEmail')
  const userName = capitalizeFirstLetter(getCookie('loggedInUsername'))
  const {
    data: tickets,
    loading: fetchLoading,
    error: fetchError,
    mutate,
  } = useFrappeGetDocList('HD Ticket', {
    fields: [
      'name',
      'subject',
      'status',
      'priority',
      'creation',
      'modified',
      'description',
      'sla',
      'response_by',
      'resolution_by',
      'agreement_status',
      'resolution_details',
      // '*',
    ],
    filters: { raised_by: userEmail },
    limit: 1, // Most recent ticket
  })

  useEffect(() => {
    if (tickets && tickets.length > 0) {
      setExistingTicket(tickets[0])
    }
  }, [tickets])

  // console.log(tickets)

  // if (fetchLoading) {
  //   return (
  //     <CCard>
  //       <CCardBody className="text-center p-6">
  //         <CSpinner color="primary" />
  //         <p className="mt-2">Loading ticket information...</p>
  //       </CCardBody>
  //     </CCard>
  //   )
  // }

  // if (createError) {
  //   console.log(fetchError)
  // }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const onSubmit = async (data) => {
    try {
      const response = await createDoc('HD Ticket', {
        subject: data.subject,
        description: data.description,
        raised_by: userEmail,
        ticket_type: 'HIE UAT CREDENTIALS',
      })

      // console.log('Ticket created:', response)
      setSubmitStatus({ type: 'success', message: 'Ticket created successfully!' })
      mutate()
      reset()
    } catch (err) {
      console.error('Error creating ticket:', err)
      setSubmitStatus({ type: 'danger', message: 'Failed to create ticket. Please try again.' })
    }
  }

  const renderTicketDetails = () => {
    if (!existingTicket) return null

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

    const statusColor = getStatusColor(existingTicket.status)

    return (
      <CCard className="border-0 shadow-lg">
        <CCardBody className="p-6">
          <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center">
            <Ticket className="mr-2" size={24} />
            Your UAT Credentials Request
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <User className="mr-2" size={18} />
                <strong className="mr-2">Ticket ID:</strong> {existingTicket.name}
              </p>
              <p className="flex items-center text-gray-700">
                <FileText className="mr-2" size={18} />
                <strong className="mr-2">Subject:</strong> {existingTicket.subject}
              </p>
              <p className="flex items-center">
                <AlertCircle className="mr-2" size={18} />
                <strong className="mr-2">Status:</strong>
                <span className={`font-semibold px-2 py-1 rounded-full ${statusColor}`}>
                  {existingTicket.status}
                </span>
              </p>
              <p className="flex items-center text-gray-700">
                <CheckCircle className="mr-2" size={18} />
                <strong className="mr-2">Priority:</strong> {existingTicket.priority}
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <Clock className="mr-2" size={18} />
                <strong className="mr-2">SLA:</strong> {existingTicket.sla}
              </p>
              <p className="flex items-center text-gray-700">
                <AlertCircle className="mr-2" size={18} />
                <strong className="mr-2">Agreement Status:</strong>{' '}
                {existingTicket.agreement_status}
              </p>
              <p className="flex items-center text-gray-700">
                <Calendar className="mr-2" size={18} />
                <strong className="mr-2">Created On:</strong> {formatDate(existingTicket.creation)}
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700">
              <strong className="mr-2">Description:</strong> {existingTicket.description}
            </p>
          </div>
        </CCardBody>
      </CCard>
    )
  }

  if (fetchLoading) {
    return (
      <CCard>
        <CCardBody className="text-center p-6">
          <CSpinner color="primary" />
          <p className="mt-2">Loading ticket information...</p>
        </CCardBody>
      </CCard>
    )
  }
  const ProcessOverview = () => {
    const steps = [
      { icon: <FileText size={24} />, text: 'Apply for test credentials', current: true },
      { icon: <Settings size={24} />, text: 'Configure your platform', current: false },
      { icon: <CheckCircle size={24} />, text: 'Publish it for certification', current: false },
    ]

    return (
      <CCard className="border-0 shadow-md mb-6">
        <CCardBody className="p-6">
          {/* <h3 className="text-xl font-semibold mb-4">Process Overview</h3> */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center mb-4 md:mb-0">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full mr-3 ${step.current ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'}`}
                >
                  {step.icon}
                </div>
                <div className="flex flex-col">
                  <span
                    className={`font-medium ${step.current ? 'text-blue-500' : 'text-gray-600'}`}
                  >
                    Step {index + 1}
                  </span>
                  <span className={`text-sm ${step.current ? 'text-blue-500' : 'text-gray-500'}`}>
                    {step.text}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block w-12 h-1 mx-4 bg-gray-200">
                    <div
                      className={`h-full ${index === 0 ? 'bg-blue-500' : 'bg-gray-200'}`}
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CCardBody>
      </CCard>
    )
  }

  const navigate = useNavigate()

  const checkForUATPass = (userBoardingPasses) => {
    if (!Array.isArray(userBoardingPasses)) return
    const hasUAT = userBoardingPasses.some((pass) => pass.authorization_type === 'U')
    if (hasUAT) {
      setHasUATPass(true)
    } else {
      setHasUATPass(false)
    }
  }

  useEffect(() => {
    checkForUATPass(userBoardingPasses)
  }, [userBoardingPasses, setHasUATPass])

  return (
    <CCard>
      <CCardBody className="bg-blue-50 p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">AFYALINK Developer Portal Support</h2>

        {existingTicket ? (
          renderTicketDetails()
        ) : (
          <>
            {/* <ProcessOverview /> */}
            <p className="mb-6 text-gray-700 bg-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
              Please fill out the form below to create a support ticket and we will get back to you
              as soon as possible.
            </p>

            {submitStatus && (
              <CAlert color={submitStatus.type} className="mb-4">
                {submitStatus.message}
              </CAlert>
            )}

            <CForm onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <CFormInput
                type="email"
                id="email_address"
                label="Email Address"
                placeholder="your-email@mail.com"
                {...register('email_address', { required: 'Email Address is required' })}
                invalid={!!errors.email_address}
                feedback={errors.email_address?.message}
              />
              <CFormInput
                type="text"
                id="subject"
                // value={`UAT credentials request for ${userName}`}
                label="Subject"
                {...register('subject', { required: 'Subject is required' })}
                invalid={!!errors.subject}
                feedback={errors.subject?.message}
                // readOnly
              />
              <CFormTextarea
                id="description"
                label="Description"
                // value={`UAT credentials request for ${userName}`}
                rows="4"
                {...register('description', { required: 'Description is required' })}
                invalid={!!errors.description}
                feedback={errors.description?.message}
                // readOnly
              />

              <div className="text-center">
                <CButton
                  type="submit"
                  color="primary"
                  className="w-full mt-4 px-4 py-2"
                  style={{ backgroundColor: '#176BB1', border: '0px' }}
                  disabled={createLoading}
                >
                  {createLoading ? 'Submitting...' : 'Raise a ticket'}
                </CButton>
              </div>
            </CForm>
          </>
        )}

        <p className="mt-6 text-sm text-center text-gray-600">
          If you need assistance, please contact{' '}
          <a href="mailto:support@dha.go.ke" className="text-blue-600 hover:underline">
            support@dha.go.ke
          </a>
          .
        </p>
      </CCardBody>
    </CCard>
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
