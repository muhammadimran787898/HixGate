import { useState } from 'react'
import axios from 'axios'
import { allTicketsAtom } from '../atoms/Atoms'
import { useAtom, useAtomValue } from 'jotai'
import { toastNotification } from '@src/utils/ToastNotifications'
import { loggedInUserDetailsAtom } from '../atoms/Atoms'
import { addCommentToTicket, createTicketRequest } from '@src/api/ticketApi'

export const useCreateNewTicket = () => {
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const loggedInUserDetails = useAtomValue(loggedInUserDetailsAtom)

  const createNewTicket = async (newTicketData) => {
    try {
      setIsLoading(true)
      // const createTicketResponse = await axios.post(
      //   `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,
      //   newTicketData,
      //   {
      //     headers: {
      //       Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
      //     },
      //   },
      // )
      const createTicketResponse = await createTicketRequest(newTicketData)
      const createdTicket = createTicketResponse.data.data
      if (createdTicket) {
        const userContactInfo =
          `Contact Info\nName: ${loggedInUserDetails.first_name} ${loggedInUserDetails.last_name}\nPhone Number: ${loggedInUserDetails.phone}\nEmail: ${loggedInUserDetails.email}`.replace(
            /\n/g,
            '<br>',
          )
        const commentInfo = {
          doctype: 'Communication',
          communication_type: 'Comment',
          comment_type: 'Info',
          reference_doctype: 'HD Ticket',
          reference_name: createdTicket.name,
          content: userContactInfo,
          sender: 'api@support.dha.go.ke',
        }
        // const addCommentResponse = await axios.post(
        //   `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/Communication`,
        //   commentInfo,
        //   {
        //     headers: {
        //       Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
        //     },
        //   },
        // )

        const addCommentResponse = await addCommentToTicket(commentInfo)
        // console.log(addCommentResponse)
      }

      setAllTickets((prevTickets) => [createTicketResponse.data.data, ...prevTickets])
      setSubmitStatus({ type: 'success', message: 'Ticket created successfully!' })
      toastNotification('Your ticket has been successfully created', 'success')
      return createTicketResponse.data.data
    } catch (error) {
      console.error('Failed to create ticket:', error)
      setSubmitStatus({ type: 'danger', message: 'Failed to create ticket. Please try again.' })
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return {
    createNewTicket,
    submitStatus,
    setSubmitStatus,
    showLoginModal,
    setShowLoginModal,
    isLoading,
    setIsLoading,
  }
}

export const useCreateNewTicketWithoutComments = () => {
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const createNewTicket = async (newTicketData) => {
    try {
      setIsLoading(true)
      // const response = await axios.post(
      //   `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,
      //   newTicketData,
      //   {
      //     headers: {
      //       Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
      //     },
      //   },
      // )
      const response = createTicketRequest(newTicketData)
      setAllTickets((prevTickets) => [...prevTickets, response.data.data])
      setSubmitStatus({ type: 'success', message: 'Ticket created successfully!' })
      toastNotification('Your ticket has been successfully created', 'success')
      return response.data.data
    } catch (error) {
      console.error('Failed to create ticket:', error)
      setSubmitStatus({ type: 'danger', message: 'Failed to create ticket. Please try again.' })
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return {
    createNewTicket,
    submitStatus,
    showLoginModal,
    setShowLoginModal,
    isLoading,
  }
}
