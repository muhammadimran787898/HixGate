import { useState, useCallback } from 'react'
import { useAtom } from 'jotai'
import axios from 'axios'
import { ticketAtoms } from '@src/state/atoms/ticketAtoms'
import { getAllTickets } from '@src/api/ticketApi'

export const useTicketsFetcher = () => {
  const { allTicketsAtom } = ticketAtoms
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const pageSize = 10

  const fetchAllTickets = useCallback(
    async (newPage = 1, category = null) => {
      setIsLoading(true)
      setError(null)
      try {
        let filters = []
        if (category && category !== 'All Categories') {
          filters.push(['ticket_type', '=', category])
        }

        // const response = await axios.get(
        //   `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/helpdesk/api/resource/HD%20Ticket`,
        //   {
        //     params: {
        //       fields: '["*"]',
        //       limit_start: (newPage - 1) * pageSize,
        //       limit_page_length: pageSize,
        //       order_by: 'creation desc',
        //       filters: JSON.stringify(filters),
        //     },
        //     headers: {
        //       Authorization: `token ${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_KEY}:${import.meta.env.VITE_GLOBAL_HELPDESK_SITE_SECRET}`,
        //     },
        //   },
        // )
        const response = await getAllTickets(page, pageSize, category)

        if (newPage === 1) {
          setAllTickets(response.data.data)
        } else {
          setAllTickets((prevTickets) => [...prevTickets, ...response.data.data])
        }
        setPage(newPage)
        setIsLoading(false)
        return response.data
      } catch (error) {
        console.error('Failed to fetch tickets:', error)
        setError('Failed to fetch tickets. Please try again.')
        setIsLoading(false)
        return null
      }
    },
    [setAllTickets],
  )

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setPage(1)
    fetchAllTickets(1, category)
  }

  return {
    allTickets,
    fetchAllTickets,
    isLoading,
    error,
    pageSize,
    selectedCategory,
    handleCategoryChange,
  }
}
