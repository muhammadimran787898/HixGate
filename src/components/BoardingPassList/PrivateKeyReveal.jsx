import React, { useState } from 'react'
import { Eye, Copy, AlertTriangle, XCircle } from 'lucide-react'
import { useFetchPrivateKey } from '@src/hooks/useApiHooks'

const PrivateKeyReveal = ({ boardingPassName }) => {
  const [isKeyRevealed, setIsKeyRevealed] = useState(false)
  const [hasBeenRevealed, setHasBeenRevealed] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  // Pass shouldFetch as second parameter
  const { privateKey, message, status, isLoading, isError } = useFetchPrivateKey(
    boardingPassName,
    isKeyRevealed,
  )
  console.log(boardingPassName)
  console.log(isError)

  const handleReveal = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsKeyRevealed(true)
    setHasBeenRevealed(true)
  }

  const copyToClipboard = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(privateKey)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleSupportAction = (action) => {
    if (action === 'raise_ticket') {
      window.open('/support')
    } else if (action === 'contact_admin') {
      window.location.href = 'mailto:support@dha.go.ke'
    }
  }

  return (
    <div className="border rounded-lg p-4 bg-gray-50 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-lg font-medium">Private Key</h4>
        {!hasBeenRevealed && !status && (
          <button
            onClick={handleReveal}
            type="button"
            disabled={isLoading}
            className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] transition-colors duration-200 disabled:opacity-50"
          >
            <Eye className="w-4 h-4 mr-2" />
            {isLoading ? 'Loading...' : 'Reveal Private Key'}
          </button>
        )}
      </div>

      {/* Initial Warning Message */}
      {!isKeyRevealed && !hasBeenRevealed && !status && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <AlertTriangle className="h-6 w-6 text-yellow-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Important Security Notice</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <ul className="list-disc space-y-1 pl-5">
                  <li>Your private key will only be shown once</li>
                  <li>Make sure to copy and store it securely</li>
                  <li>We cannot recover this key if you lose it</li>
                  <li>Never share this key with anyone</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error State */}
      {status === 'error' && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md mb-4">
          <div className="flex">
            <XCircle className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-[#176BB1]">
                {message.includes('already been viewed')
                  ? 'Private Key Already Viewed'
                  : 'Unable to Retrieve Private Key'}
              </h3>
              <div className="mt-2 text-sm text-gray-600">
                {message}
                <button
                  onClick={() => handleSupportAction('raise_ticket')}
                  className="block mt-2 text-[#176BB1] hover:text-[#145d9e] hover:underline"
                >
                  Please contact support by raising a ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success State - Show Private Key */}
      {status === 'success' && privateKey && (
        <div className="mt-3">
          <div className="relative">
            <textarea
              readOnly
              rows={8}
              value={privateKey}
              className="w-full h-48 font-mono text-sm p-3 bg-white border rounded"
            />
            {isCopied && (
              <span className="absolute top-2 right-2 p-2 text-green-600 text-sm bg-white px-2 py-1 rounded border">
                Copied to Clipboard!
              </span>
            )}
            {!isCopied && (
              <button
                onClick={copyToClipboard}
                type="button"
                className="absolute top-2 right-2 p-2 bg-gray-100 rounded hover:bg-gray-200 transition-colors duration-200"
                title="Copy to clipboard"
              >
                <Copy className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="mt-3 text-red-600 text-sm flex items-center">
            <AlertTriangle className="w-4 h-4 mr-1" />
            This key will not be shown again. Please save it securely now.
          </div>
        </div>
      )}
    </div>
  )
}

export default PrivateKeyReveal
