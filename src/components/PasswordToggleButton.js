import React from 'react'
import { Eye, EyeOff } from 'lucide-react'

const PasswordToggleButton = ({ showPassword, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-gray-700 focus:outline-none"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? (
        <EyeOff className="w-5 h-5" />
      ) : (
        <Eye className="w-5 h-5" />
      )}
    </button>
  )
}

export default PasswordToggleButton