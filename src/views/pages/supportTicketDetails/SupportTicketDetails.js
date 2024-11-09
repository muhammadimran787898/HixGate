import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAtom, useAtomValue } from 'jotai'
import { ticketAtoms } from '@src/state/atoms/index'
import RenderTicketDetails from '@src/components/AfyaLinkSupport/RenderTicketDetails'
import { CCard, CCardBody, CSpinner } from '@coreui/react'
import { useFetchTicketsPerUser } from '@src/components/AfyaLinkSupport/FetchTicketsByUser'

const SupportTicketDetails = () => {
  const { id } = useParams()
  const { allTicketsByUserAtom } = ticketAtoms
  const { allTicketsByUser, isLoading: isLoadingTickets } = useFetchTicketsPerUser()
  const [foundTicket, setFoundTicket] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const findSupportTicket = () => {
      const foundTicket = allTicketsByUser.find((t) => String(t.name) === String(id))
      setFoundTicket(foundTicket || null)
      setIsLoading(false)
    }

    if (allTicketsByUser.length > 0) {
      findSupportTicket()
    } else {
      setIsLoading(false)
    }
  }, [id, allTicketsByUser])

  if (isLoading || isLoadingTickets) {
    return (
      <CCard>
        <CCardBody className="text-center p-6">
          <CSpinner color="primary" />
          <p className="mt-2">Loading ticket information...</p>
        </CCardBody>
      </CCard>
    )
  }

  if (!foundTicket) {
    return (
      <CCard>
        <CCardBody className="text-center p-6">
          <p className="text-lg font-semibold mb-2">Ticket not found</p>
          <p>The requested ticket could not be found.</p>
        </CCardBody>
      </CCard>
    )
  }

  return (
    <CCard>
      <CCardBody>
        <RenderTicketDetails selectedTicket={foundTicket} />
      </CCardBody>
    </CCard>
  )
}

export default SupportTicketDetails
