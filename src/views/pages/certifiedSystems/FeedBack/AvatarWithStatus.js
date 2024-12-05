import React from 'react'
import { CAvatar } from '@coreui/react'
import { FaUserCircle } from 'react-icons/fa'

const AvatarWithStatus = ({ isOnline = false, size = 'md' }) => {
  const statusColor = isOnline ? 'bg-green-500' : 'bg-gray-400'

  return (
    <div className="relative">
      <CAvatar color="primary" text={<FaUserCircle />} size={size} />
      <span
        className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white ${statusColor}`}
      ></span>
    </div>
  )
}

export default AvatarWithStatus
