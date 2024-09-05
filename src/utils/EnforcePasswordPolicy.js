const enforcePasswordPolicy = (password) => {
  const minLength = 8
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*]/.test(password)

  if (password.length < minLength) {
    return 'Password must be at least 8 characters long.'
  }
  if (!hasUpperCase) {
    return 'Password must include at least one uppercase letter.'
  }
  if (!hasLowerCase) {
    return 'Password must include at least one lowercase letter.'
  }
  if (!hasNumbers) {
    return 'Password must include at least one number.'
  }
  if (!hasSpecialChar) {
    return 'Password must include at least one special character (!, @, #, $, %, ^, &, or *).'
  }

  return null
}

const generateStrongPassword = (length = 12) => {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const numbers = '0123456789'
  const specialChars = '!@#$%^&*'
  const allChars = uppercase + lowercase + numbers + specialChars

  let password = ''

  // Ensure at least one character from each category
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]
  password += specialChars[Math.floor(Math.random() * specialChars.length)]

  // Fill the rest of the password
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)]
  }

  // Shuffle the password
  password = password
    .split('')
    .sort(() => 0.5 - Math.random())
    .join('')

  return password
}
export { enforcePasswordPolicy, generateStrongPassword }
