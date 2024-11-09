import React, { useState } from 'react'

// Assuming you have a toastNotification function to show notifications
const toastNotification = (message, type) => {
  // Implement your notification logic here (e.g., toast popups)
  // console.log(`${type}: ${message}`)
}

const CopyToClipboard = ({ text }) => {
  const [isCopied, setIsCopied] = useState(false)

  const handleCopy = () => {
    try {
      // Copy the text to the clipboard
      navigator.clipboard.writeText(text)

      // Show success notification
      toastNotification('Successfully copied to clipboard!', 'success')

      // Update the state to show "Copied!"
      setIsCopied(true)

      // Reset the copied state after 2 seconds
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      // Handle error and show error notification
      toastNotification('Failed to copy to clipboard', 'error')
      console.error('Failed to copy text: ', error)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <span>{text}</span>
      <button onClick={handleCopy} className="bg-blue-500 text-white p-2 rounded">
        {isCopied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  )
}

export default CopyToClipboard
