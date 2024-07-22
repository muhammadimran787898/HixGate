const maskData = (data) => {
  const maskString = (str) => {
    if (str.length <= 2) return str
    const firstTwo = str.slice(0, 2)
    return `${firstTwo}${'*'.repeat(str.length - 2)}`
  }

  const maskEmail = (email) => {
    const [localPart, domain] = email.split('@')
    if (localPart.length <= 2) return `${localPart}*@${domain}`
    const firstTwo = localPart.slice(0, 2)
    const lastChar = localPart.slice(-1)
    return `${firstTwo}${'*'.repeat(localPart.length - 3)}${lastChar}@${domain}`
  }

  const maskPhoneNumber = (phone) => {
    if (phone.length <= 7) return phone
    const firstSix = phone.slice(0, 7)
    const lastDigit = phone.slice(-1)
    return `${firstSix}${'*'.repeat(phone.length - 4)}${lastDigit}`
  }

  const maskedData = {}
  for (const key in data) {
    if (key === 'email') {
      maskedData[key] = maskEmail(data[key])
    } else if (key === 'phoneNumber') {
      maskedData[key] = maskPhoneNumber(data[key])
    } else {
      maskedData[key] = maskString(data[key])
    }
  }

  return maskedData
}

export default maskData
