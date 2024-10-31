import { ENDPOINTS } from './apiConfig'

export const createTicketRequest = async (newTicketData) => {
  try {
    const response = await axiosInstance.post(ENDPOINTS.TICKET_URL, newTicketData, {
      authType: AuthType.SUPPORT,
    })
    return response.data
  } catch (error) {
    console.error('Failed to create ticket:', error)
    throw error
  }
}

export const addCommentToTicket = async (createdTicketName, userContactInfo) => {
  const commentInfo = {
    doctype: 'Communication',
    communication_type: 'Comment',
    comment_type: 'Info',
    reference_doctype: 'HD Ticket',
    reference_name: createdTicketName,
    content: userContactInfo,
    sender: 'api@support.dha.go.ke',
  }

  try {
    const response = await axiosInstance.post(ENDPOINTS.ADD_COMMENT, commentInfo, {
      authType: AuthType.SUPPORT,
    })
    return response.data
  } catch (error) {
    console.error('Failed to add comment to ticket:', error)
    throw error
  }
}

export const getTicketsByUser = async (userEmail) => {
  try {
    const response = await axiosInstance.get(ENDPOINTS.FETCH_TICKETS, {
      params: {
        fields: '["*"]',
        filters: JSON.stringify([['raised_by', '=', userEmail]]),
      },
      authType: AuthType.SUPPORT,
    })
    return response.data.data || []
  } catch (error) {
    console.error('Failed to fetch tickets by user:', error)
    throw error
  }
}

export const getAllTickets = async (page = 1, pageSize = 10, category = null) => {
  try {
    let filters = []
    if (category && category !== 'All Categories') {
      filters.push(['ticket_type', '=', category])
    }

    const response = await axiosInstance.get(ENDPOINTS.TICKET_URL, {
      params: {
        fields: '["*"]',
        limit_start: (page - 1) * pageSize,
        limit_page_length: pageSize,
        order_by: 'creation desc',
        filters: JSON.stringify(filters),
      },
      authType: AuthType.ADMIN,
    })

    return response.data
  } catch (error) {
    console.error('Failed to fetch tickets:', error)
    throw error
  }
}
