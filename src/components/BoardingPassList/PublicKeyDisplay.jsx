import React, { useState, useEffect } from 'react'
import { Copy, Info } from 'lucide-react'

const PublicKeyDisplay = ({ publicKey, isEditing = false, register }) => {
  const [isCopied, setIsCopied] = useState(false)
  const [keyValue, setKeyValue] = useState(publicKey)

  useEffect(() => {
    setKeyValue(publicKey)
  }, [publicKey])

  const handleKeyChange = (e) => {
    if (isEditing) {
      setKeyValue(e.target.value)
    }
  }

  const copyToClipboard = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    try {
      await navigator.clipboard.writeText(publicKey)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  // if (!publicKey) return null

  return (
    <div className="border rounded-lg p-4 bg-gray-50 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-lg font-medium">Public Key</h4>
        <button
          type="button"
          onClick={copyToClipboard}
          className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] transition-colors duration-200"
        >
          <Copy className="w-4 h-4 mr-2" />
          Copy Public Key
        </button>
      </div>

      {/* <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-3">
        <div className="flex">
          <Info className="h-6 w-6 text-[#176BB1]" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-[#176BB1]">About Your Public Key</h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc space-y-1 pl-5">
                <li>This is your public key for secure data exchange</li>
                <li>This key will be used to encrypt data sent to you</li>
                <li>You can access this key anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </div> */}

      <div className="relative">
        <textarea
          readOnly={!isEditing}
          rows={8}
          value={publicKey}
          {...register('public_key')}
          onChange={handleKeyChange}
          className={`w-full h-60 font-mono text-sm p-3 bg-white text-gray-700 border rounded ${
            !isEditing ? 'cursor-not-allowed' : ''
          }`}
        />
        {isCopied && (
          <span className=" text-green-800 text-sm bg-white px-2 py-1 rounded border">
            Copied to Clipboard!
          </span>
        )}
      </div>
    </div>
  )
}

export default PublicKeyDisplay
