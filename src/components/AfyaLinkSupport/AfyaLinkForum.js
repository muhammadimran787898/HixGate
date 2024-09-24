import React, { useState } from 'react'
import {
  CCard,
  CCardBody,
  CButton,
  CForm,
  CFormInput,
  CFormTextarea,
  CAlert,
  CSpinner,
  CFormSelect,
  CModal,
  CModalBody,
} from '@coreui/react'
import axios from 'axios'
import { MessageCircle, MessageSquare } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useFrappeCreateDoc, useFrappeGetDocList } from 'frappe-react-sdk'
import { getCookie } from '../Cookies'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'
import LandingPageHeader from '../LandingPageHeader/LandingPageHeader'
import ForumTicketCard from './ForumTicketCard'
import unDrawNoData from '@src/assets/undraw/undraw_no_data_re_kwbl.svg'
import LoginSection from '../auth/LoginSection'
import { allTicketsAtom } from '../atoms/Atoms'
import { useAtom } from 'jotai'

const AfyaLinkForum = () => {
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const userEmail = getCookie('loggedInUserEmail')
  const userName = capitalizeFirstLetter(getCookie('loggedInUsername'))

  // console.log(allTickets)

  const createNewTicket = async (newTicketData) => {
    try {
      setIsLoading(true)
      const response = await axios.post(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,
        newTicketData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
          },
        },
      )
      // console.log(response)
      setAllTickets((prevTickets) => [...prevTickets, response.data.data])
      setSubmitStatus({ type: 'success', message: 'Ticket created successfully!' })
      return response.data.data
    } catch (error) {
      console.error('Failed to create ticket:', error)
      setSubmitStatus({ type: 'danger', message: 'Failed to create ticket. Please try again.' })
      return null
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmit = async (data) => {
    const newTicketData = {
      ...data,
      agent_group: import.meta.env.VITE_GLOBAL_HELPDESK_AGENT_GROUP,
      raised_by: userEmail,
    }
    // console.log(newTicketData)
    if (userEmail) {
      try {
        createNewTicket(newTicketData)
        reset()
      } catch (err) {
        console.error('Error creating ticket:', err)
      } finally {
      }
    } else {
      setShowLoginModal(true)
    }
  }

  return (
    <div className="">
      <LandingPageHeader />
      <div className="py-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-3 flex items-center justify-center">
          {/* <BookOpen className="mr-3" size={36} /> */}
          Developer Central
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your one-stop resource for support on API issues, solutions, and integration insights.
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-6 w-5/6 m-auto justify-center my-3 ">
        <div className="w-full md:w-1/2">
          <CCard>
            <CCardBody className="bg-gray-50 p-6">
              <h2 className="text-2xl font-bold mb-4 text-center flex items-center justify-center">
                <MessageCircle className="mr-2" />
                Start a Discussion
              </h2>
              <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 rounded-lg overflow-hidden">
                <div className="p-4">
                  <h4 className="text-blue-700 font-semibold mb-2">Welcome to Our Support Forum</h4>
                  <p className="text-gray-700">
                    Feel free to raise issues, ask questions, or discuss topics related to our APIs
                    and services.
                    <span className=" text-red-600"> Please remember:</span>
                  </p>
                  <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                    <li>
                      Do not post any personal or private information (e.g., API keys, passwords)
                    </li>
                    <li>This is a public forum visible to all users</li>
                  </ul>
                </div>
              </div>

              {submitStatus && (
                <CAlert color={submitStatus.type} className="mb-4">
                  {submitStatus.message}
                </CAlert>
              )}

              <CForm onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <CFormInput
                  type="text"
                  id="subject"
                  label="Topic"
                  placeholder="Enter the subject of discussion"
                  {...register('subject', { required: 'Topic is required' })}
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
                  label="Content"
                  rows="6"
                  placeholder="Provide details, context, or your question here..."
                  {...register('description', { required: 'Content is required' })}
                  invalid={!!errors.description}
                  feedback={errors.description?.message}
                />

                <div className="text-center">
                  <CButton
                    type="submit"
                    color="primary"
                    className="w-full mt-4 px-4 py-2"
                    style={{ backgroundColor: '#176BB1', border: '0px' }}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Posting...' : 'Post Discussion'}
                  </CButton>
                </div>
              </CForm>
            </CCardBody>
          </CCard>
        </div>

        <div className="w-full md:w-1/2">
          <CCard className="h-full">
            <CCardBody
              className="bg-gray-50 p-6 flex flex-col"
              style={{ maxHeight: 'calc(100vh - 100px)' }}
            >
              {/* <h2 className="text-2xl font-bold mb-4 text-center">Recent Discussions</h2> */}
              {/* {fetchLoading ? (
                <div className="text-center">
                  <CSpinner color="primary" />
                  <p className="mt-2">Loading discussions...</p>
                </div>
              ) : fetchError ? (
                <CAlert color="danger">Error fetching discussions. Please try again.</CAlert>
              ) : (
                <div className="space-y-4 overflow-y-auto flex-grow">
                  {allTickets && allTickets.length > 0 ? (
                    allTickets
                      .reverse()
                      .map((ticket) => <ForumTicketCard key={ticket.name} ticket={ticket} />)
                  ) : (
                    <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
                      <img
                        src={unDrawNoData}
                        alt="No data illustration"
                        className=" mx-auto w-full max-h-40"
                      />
                      <p className="text-xl font-semibold">No discussions found</p>
                      <p className="mt-2">Be the first to start a discussion!</p>
                      <MessageSquare className="mt-4 text-gray-400" size={48} />
                    </div>
                  )}
                </div>
              )} */}

              <div className="space-y-4 overflow-y-auto flex-grow">
                {allTickets && allTickets.length > 0 ? (
                  allTickets
                    .reverse()
                    .map((ticket) => <ForumTicketCard key={ticket.name} ticket={ticket} />)
                ) : (
                  <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
                    <img
                      src={unDrawNoData}
                      alt="No data illustration"
                      className=" mx-auto w-full max-h-40"
                    />
                    <p className="text-xl font-semibold">No discussions found</p>
                    <p className="mt-2">Be the first to start a discussion!</p>
                    <MessageSquare className="mt-4 text-gray-400" size={48} />
                  </div>
                )}
              </div>
            </CCardBody>
          </CCard>
        </div>
      </div>

      <CModal visible={showLoginModal} onClose={() => setShowLoginModal(false)} centered="true">
        <CModalBody>
          <LoginSection setShowLoginModal={setShowLoginModal} />
        </CModalBody>
      </CModal>
    </div>
  )
}

export default AfyaLinkForum

// const tickets1 = [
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
//   },
// ]
