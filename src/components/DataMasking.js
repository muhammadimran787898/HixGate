const maskData = (data) => {
  // console.log(data)

  const maskString = (str) => {
    if (!str) return str
    if (str.length <= 2) return str
    const firstTwo = str.slice(0, 2)
    return `${firstTwo}${'*'.repeat(str.length - 2)}`
  }

  const maskEmail = (email) => {
    if (!email) return email
    const [localPart, domain] = email.split('@')
    if (localPart.length <= 2) return `${localPart}*@${domain}`
    const firstTwo = localPart.slice(0, 2)
    const lastChar = localPart.slice(-1)
    return `${firstTwo}${'*'.repeat(localPart.length - 3)}${lastChar}@${domain}`
  }

  const maskPhoneNumber = (phone) => {
    if (!phone) return phone
    if (phone.length <= 7) return phone
    const firstSix = phone.slice(0, 7)
    const lastDigit = phone.slice(-1)
    return `${firstSix}${'*'.repeat(phone.length - 8)}${lastDigit}`
  }

  const maskedData = {}
  for (const key in data) {
    if (!data[key]) {
      maskedData[key] = data[key]
    } else if (key === 'email') {
      maskedData[key] = maskEmail(data[key])
    } else if (key === 'phoneNumber') {
      maskedData[key] = maskPhoneNumber(data[key])
    } else if (key === 'cr_id') {
      // No action needed
    } else {
      maskedData[key] = maskString(data[key])
    }
  }

  return maskedData
}

export default maskData
