import { useState } from 'react'
import { toastNotification } from '@src/utils/ToastNotifications'
import { decryptRSA } from '@src/utils/Decrypt'

export const decryptValue = async (value, defaultMessage = 'Not available') => {
  if (!value || value.trim() === '') {
    return defaultMessage
  }

  try {
    const decryptedValue = await decryptRSA(value)
    return decryptedValue || defaultMessage
  } catch (error) {
    console.error('Decryption error:', error)
    toastNotification('Failed to decrypt value: ' + error.message, 'error')
    return defaultMessage
  }
}

// Hook for handling encrypted values
export const useEncryptedValue = (initialValue) => {
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [decryptedValue, setDecryptedValue] = useState(null)

  const decrypt = async () => {
    if (!initialValue) return

    setIsDecrypting(true)
    try {
      const decrypted = await decryptValue(initialValue)
      setDecryptedValue(decrypted)
      return decrypted
    } finally {
      setIsDecrypting(false)
    }
  }

  return { decrypt, isDecrypting, decryptedValue }
}
