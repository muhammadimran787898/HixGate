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
import { facilityAtoms, authAtoms } from '@src/state/atoms/index'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import 'tailwindcss/tailwind.css'
import { useFrappeCreateDoc, useFrappeGetDocList } from 'frappe-react-sdk'

import { getCookie } from '@src/utils/CookieUtils'

import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const AuthRequestIntro = ({ currentStep, setCurrentStep }) => {
  const { globalUserBoardingPassesAtom } = facilityAtoms
  const { loggedInUsername } = authAtoms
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
    ],
    filters: { raised_by: 'michellemwangim@gmail.com' },
    limit: 1, // Most recent ticket
  })

  const userEmail = getCookie('loggedInUserEmail')
  const userName = capitalizeFirstLetter(getCookie('loggedInUsername'))

  useEffect(() => {
    if (tickets && tickets.length > 0) {
      setExistingTicket(tickets[0])
    }
  }, [tickets])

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

  // if (fetchError) {
  //   return (
  //     <CCard>
  //       <CCardBody className="text-center p-6">
  //         <CAlert color="danger">Error loading ticket information. Please try again later.</CAlert>
  //       </CCardBody>
  //     </CCard>
  //   )
  // }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const onSubmit = async (data) => {
    try {
      const response = await createDoc('HD Ticket', {
        subject: data.subject,
        description: data.description,
        raised_by: 'michellemwangim@gmail.com',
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

  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const navigate = useNavigate()

  const handleViewCredentials = () => {
    navigate('/boarding-pass')
  }

  // console.log(userBoardingPasses)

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
    // <CCard>
    //   <CCardBody className="bg-blue-100 text-center">
    //     <h2 className="text-2xl font-bold mb-4 text-center">Onboard a UAT Facility</h2>

    //     <p className="mb-4">
    //       This process will create an organization. The credentials provided will be used for your{' '}
    //       <strong>UAT</strong> needs across all applications within <strong>one</strong>{' '}
    //       organization.
    //     </p>

    //     <p className="mb-4">
    //       These credentials will give you access to a sandboxed environment where you can safely
    //       test and validate our applications.
    //     </p>

    //     <div className="text-center">
    //       <CButton
    //         color="primary w-full mt-4"
    //         className="px-4 py-2"
    //         onClick={handleProceed}
    //         style={{ backgroundColor: '#176BB1', border: '0px' }}
    //       >
    //         Proceed
    //       </CButton>
    //     </div>
    //   </CCardBody>
    // </CCard>

    // <CCard>
    //   <CCardBody className="bg-blue-100 text-center p-6">
    //     <h2 className="text-2xl font-bold mb-4 text-center">
    //       {hasUATPass ? 'UAT Facility Credentials' : 'Onboard a UAT Facility'}
    //     </h2>

    //     <p className="mb-4">
    //       {hasUATPass
    //         ? 'You already have pass credentials for a UAT facility. These credentials give you access to a sandboxed environment where you can safely test and validate our applications across '
    //         : 'These credentials will give you access to a sandboxed environment where you can safely test and validate our applications across '}
    //       <strong>one</strong> organization.
    //     </p>

    //     {hasUATPass ? (
    //       <>
    //         {/* <p className="mb-4">Click the button below to view your existing UAT credentials.</p> */}
    //         <div className="text-center">
    //           <CButton
    //             color="primary"
    //             className="w-1/3 m-auto mt-1 px-4 py-2"
    //             style={{ backgroundColor: '#176BB1', border: '0px' }}
    //             onClick={handleViewCredentials}
    //           >
    //             View UAT Credentials
    //           </CButton>
    //         </div>
    //       </>
    //     ) : (
    //       <p className="mb-4">
    //         You can request UAT credentials by sending an email to{' '}
    //         <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
    //           support@tiberbu.com
    //         </a>
    //         .
    //       </p>
    //     )}

    //     <p className="mt-4 text-sm text-gray-600">
    //       If you need assistance, please contact{' '}
    //       <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
    //         support@tiberbu.com
    //       </a>
    //       .
    //     </p>
    //   </CCardBody>
    // </CCard>

    <CCard>
      <CCardBody className="bg-blue-100 p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">HMIS Integration: UAT Credentials</h2>

        {existingTicket ? (
          renderTicketDetails()
        ) : (
          <>
            {/* <ProcessOverview /> */}
            <p className="mb-6 text-gray-700 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              Please fill out the form below to request UAT credentials. These credentials will give
              you access to a sandboxed environment where you can safely test and validate your
              applications.
            </p>

            {submitStatus && (
              <CAlert color={submitStatus.type} className="mb-4">
                {submitStatus.message}
              </CAlert>
            )}

            <CForm onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <CFormInput
                type="text"
                id="subject"
                value={`UAT credentials request for ${userName}`}
                label="Subject"
                {...register('subject', { required: 'Subject is required' })}
                invalid={!!errors.subject}
                feedback={errors.subject?.message}
                readOnly
              />
              <CFormTextarea
                id="description"
                label="Description"
                value={`UAT credentials request for ${userName}`}
                rows="4"
                {...register('description', { required: 'Description is required' })}
                invalid={!!errors.description}
                feedback={errors.description?.message}
                readOnly
              />
              <CFormInput
                type="text"
                id="Phone Number"
                label="Phone Number"
                placeholder="0712..."
                {...register('phone_number', { required: 'Phone number is required' })}
                invalid={!!errors.phone_number}
                feedback={errors.phone_number?.message}
              />
              <div className="text-center">
                <CButton
                  type="submit"
                  color="primary"
                  className="w-1/2 mt-4 px-4 py-2"
                  style={{ backgroundColor: '#176BB1', border: '0px' }}
                  disabled={createLoading}
                >
                  {createLoading ? 'Submitting...' : 'Raise a ticket'}
                </CButton>
              </div>
            </CForm>
          </>
        )}

        <p className="mt-6 text-sm text-gray-600">
          If you need assistance, please contact{' '}
          <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
            support@tiberbu.com
          </a>
          .
        </p>
      </CCardBody>
    </CCard>
  )
}

export default AuthRequestIntro
