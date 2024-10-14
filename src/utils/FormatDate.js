const formatDate = (dateString) => {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }
  return new Date(dateString).toLocaleString('en-US', options)
}

const formatDateSimple = (dateString) => {
  return new Date(dateString).toLocaleString()
}

const calculateDaysRemaining = (expiryDate) => {
  const today = new Date()
  const timeDiff = expiryDate.getTime() - today.getTime()
  const daysRemaining = Math.ceil(timeDiff / (1000 * 3600 * 24))
  return daysRemaining
}

const calculateExpiryDate = (creationDateString) => {
  const creationDate = new Date(creationDateString)
  const expiryDate = new Date(creationDate.getTime() + 90 * 24 * 60 * 60 * 1000)
  return expiryDate.toISOString().slice(0, 19).replace('T', ' ')
}
export { formatDate, formatDateSimple, calculateDaysRemaining, calculateExpiryDate }
