import React, { useEffect, useCallback, useState } from 'react'
import { useAtom } from 'jotai'
import axios from 'axios'

import { getCookie } from '@src/utils/CookieUtils'
import { ticketAtoms } from '@src/state/atoms/index'
import { getTicketsByUser } from '@src/api/ticketApi'

export const useFetchTicketsPerUser = () => {
  const { allTicketsByUserAtom } = ticketAtoms
  const [allTicketsByUser, setAllTicketsByUser] = useAtom(allTicketsByUserAtom)
  const [isLoading, setIsLoading] = useState(true)
  const userEmail = getCookie('loggedInUserEmail')

  const fetchTicketsByUser = useCallback(async () => {
    setIsLoading(true)
    try {
      // const response = await axios.get(
      //   `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,
      //   {
      //     params: {
      //       fields: '["*"]',
      //       filters: JSON.stringify([['raised_by', '=', userEmail]]),
      //     },
      //     headers: {
      //       Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
      //     },
      //   },
      // )

      const response = await getTicketsByUser(userEmail)
      console.log('response', response)
      setAllTicketsByUser(response || [])
      return response
    } catch (error) {
      console.error('Failed to fetch tickets:', error)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [userEmail, setAllTicketsByUser, setIsLoading])

  useEffect(() => {
    fetchTicketsByUser().finally(() => setIsLoading(false))
  }, [fetchTicketsByUser])

  return {
    fetchTicketsByUser,
    setAllTicketsByUser,
    allTicketsByUser,
    isLoading,
  }
}
