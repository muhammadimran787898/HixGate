import { useState } from 'react'
import axios from 'axios'
import { allTicketsAtom } from '../atoms/Atoms'
import { useAtom } from 'jotai'
import { toastNotification } from '@src/utils/ToastNotifications'

export const useCreateNewTicket = () => {
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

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
