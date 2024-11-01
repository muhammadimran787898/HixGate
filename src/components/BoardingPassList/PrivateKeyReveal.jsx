import React, { useState } from 'react'
import { Eye, Copy, AlertTriangle } from 'lucide-react'

const PrivateKeyReveal = ({ privateKey, onPrivateKeyCopied }) => {
  const [isKeyRevealed, setIsKeyRevealed] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleReveal = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsKeyRevealed(true)
  }

  const copyToClipboard = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    try {
      await navigator.clipboard.writeText(privateKey)
      setIsCopied(true)
      onPrivateKeyCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="border rounded-lg p-4 bg-gray-50 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-lg font-medium">Private Key</h4>
        {!isKeyRevealed ? (
          <button
            onClick={handleReveal}
            type="button"
            className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] transition-colors duration-200"
          >
            <Eye className="w-4 h-4 mr-2" />
            Reveal Private Key
          </button>
        ) : (
          <button
            type="button"
            onClick={copyToClipboard}
            className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] transition-colors duration-200"
          >
            <Copy className="w-4 h-4 mr-2" />
            {isCopied ? 'Copied!' : 'Copy Private Key'}
          </button>
        )}
      </div>

      {/* Initial Warning Message */}
      {!isKeyRevealed && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <AlertTriangle className="h-6 w-6 text-yellow-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Important Security Notice</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <ul className="list-disc space-y-1 pl-5">
                  <li>This private key will only be available once</li>
                  <li>You'll need this key to decrypt data</li>
                  <li>Store it securely after revealing</li>
                  <li>Never share this key with anyone</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Show Private Key when revealed */}
      {isKeyRevealed && (
        <div className="mt-3">
          <div className="relative">
            <textarea
              readOnly
              rows={8}
              value={privateKey}
              className="w-full h-48 font-mono text-sm p-3 bg-white border rounded"
            />
          </div>

          <div className="mt-3 text-red-600 text-sm flex items-center">
            <AlertTriangle className="w-4 h-4 mr-1" />
            Make sure to save this private key securely. It will not be accessible again.
          </div>
        </div>
      )}
    </div>
  )
}

export default PrivateKeyReveal
