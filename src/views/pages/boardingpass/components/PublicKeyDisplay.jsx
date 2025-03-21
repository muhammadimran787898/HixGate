import React, { useState, useEffect } from 'react'
import { Copy, Info } from 'lucide-react'

const PublicKeyDisplay = ({ publicKey, title = 'Public Key', isEditing = false, register }) => {
  const [isCopied, setIsCopied] = useState(false)

  // Add local state to track the public key
  const [localPublicKey, setLocalPublicKey] = useState(publicKey)

  // Update local state when prop changes
  useEffect(() => {
    setLocalPublicKey(publicKey)
  }, [publicKey])

  const copyToClipboard = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    try {
      const textToCopy = publicKey
      await navigator.clipboard.writeText(textToCopy)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="border rounded-lg p-4 bg-gray-50 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-lg font-medium">{title}</h4>
        <button
          type="button"
          onClick={copyToClipboard}
          className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] transition-colors duration-200"
        >
          <Copy className="w-4 h-4 mr-2" />
          {isCopied ? 'Copied!' : 'Copy Public Key'}
        </button>
      </div>

      <div className="relative">
        {isEditing !== undefined ? (
          // BoardingPassDetails case
          <textarea
            {...register('public_key')}
            readOnly={!isEditing}
            rows={8}
            // value={localPublicKey || ''}
            defaultValue={localPublicKey || ''}
            className={`w-full h-60 font-mono text-sm p-3 border rounded ${
              !isEditing ? 'cursor-not-allowed bg-gray-50' : 'bg-white'
            }`}
          />
        ) : (
          // GenerateClientKeys case
          <textarea
            {...register('public_key')}
            value={localPublicKey || ''}
            readOnly
            rows={8}
            className="w-full h-60 font-mono text-sm p-3 bg-gray-50 border rounded cursor-not-allowed"
          />
        )}
        {isCopied && (
          <div className="absolute top-2 right-2">
            <span className="text-green-800 text-sm bg-white px-2 py-1 rounded border shadow-sm">
              Copied to clipboard!
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default PublicKeyDisplay
