import React, { useState } from 'react'
import { CButton, CFormTextarea } from '@coreui/react'
import { ArrowRight, Ellipsis } from 'lucide-react'

const ReplyForm = ({ onSend, placeholder = 'Send a message', autoFocus = false }) => {
  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (message.trim() === '') return
    onSend(message)
    setMessage('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative">
      <CFormTextarea
        className="w-full pr-16"
        rows="3"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
      />
      <CButton className="absolute bottom-2 right-16">
        <Ellipsis />
      </CButton>

      <div className="text-white absolute bottom-2 right-2">
        <CButton
          color="primary"
          style={{ backgroundColor: '#176BB1', border: '0px' }}
          form="uploadForm"
          onClick={handleSend}
          disabled={message.trim() === ''}
        >
          Send
        </CButton>
      </div>
    </div>
  )
}

export default ReplyForm
