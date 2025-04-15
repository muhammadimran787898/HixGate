const maskData = (data) => {
  const maskString = (str) => {
    if (typeof str !== 'string') return str
    if (str.length <= 2) return str
    const firstTwo = str.slice(0, 2)
    return `${firstTwo}${'*'.repeat(str.length - 2)}`
  }

  const maskEmail = (email) => {
    if (typeof email !== 'string') return email
    const [localPart, domain] = email.split('@')
    if (!domain) return maskString(email) // Handle case where email doesn't contain @
    if (localPart.length <= 2) return `${localPart}*@${domain}`
    const firstTwo = localPart.slice(0, 2)
    const lastChar = localPart.slice(-1)
    return `${firstTwo}${'*'.repeat(localPart.length - 3)}${lastChar}@${domain}`
  }

  const maskPhoneNumber = (phone) => {
    if (typeof phone !== 'string') return phone
    if (phone.length <= 7) return phone
    const firstSix = phone.slice(0, 7)
    const lastDigit = phone.slice(-1)
    return `${firstSix}${'*'.repeat(phone.length - 8)}${lastDigit}`
  }

  const maskFully = (str) => {
    if (typeof str !== 'string') return str
    return '*'.repeat(str.length)
  }

  const maskedData = {}
  for (const key in data) {
    if (data[key] === null || data[key] === undefined) {
      maskedData[key] = data[key]
    } else if (key === 'official_email') {
      maskedData[key] = maskEmail(data[key])
    } else if (key === 'phoneNumber' || key === 'telephone_no') {
      maskedData[key] = maskPhoneNumber(data[key])
    } else if (
      [
        'cr_id',
        'name',
        'facility_code',
        'facility_name',
        'industry',
        'county',
        'sub_county',
        'physical_address',
        'gender',
        'email',
        'facility_registration_number',
        'phoneNumber',
        'organization',
        'system',
        'facility_fid'
      ].includes(key)
    ) {
      maskedData[key] = data[key]
    } else if (
      [
        'facility_registration_number',
        'facility_owner',
        'facility_owner_id_number',
        'kra_pin',
        'finsprint_wallet_id',
        'parent_location',
        'root_parent',
      ].includes(key)
    ) {
      maskedData[key] = maskFully(data[key])
    } else {
      maskedData[key] = maskString(data[key])
    }
  }

  return maskedData
}

export default maskData
