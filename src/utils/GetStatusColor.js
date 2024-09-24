const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'open':
      return 'bg-yellow-100 text-yellow-800'
    case 'replied':
      return 'bg-blue-100 text-blue-800'
    case 'resolved':
      return 'bg-green-100 text-green-800'
    case 'closed':
      return 'bg-gray-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export { getStatusColor }
