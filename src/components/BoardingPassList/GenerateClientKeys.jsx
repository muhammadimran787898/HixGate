// import React, { useEffect, useState } from 'react'
// import { Info, Key, Shield, Loader } from 'lucide-react'
// import { CAlert } from '@coreui/react'
// import { useGenerateClientKeys } from '@src/hooks/useApiHooks'
// import PublicKeyDisplay from './PublicKeyDisplay'
// import PrivateKeyReveal from './PrivateKeyReveal'

// const GenerateClientKeys = ({
//   onKeysGenerated,
//   register,
//   onPrivateKeyCopied,
//   setValue,
//   shouldClear,
// }) => {
//   const [generateNow, setGenerateNow] = useState(false)
//   const { keys, status, isLoading, isError } = useGenerateClientKeys(generateNow)
//   const [showPublicKey, setShowPublicKey] = useState(false)
//   const showPublicKeyDisplay = status === 'success' && keys?.client_public_key

//   useEffect(() => {
//     if (shouldClear) {
//       setGenerateNow(false)
//       setShowPublicKey(false)
//       onKeysGenerated(false)
//       onPrivateKeyCopied(false)
//     }
//   }, [shouldClear, onKeysGenerated, onPrivateKeyCopied])

//   useEffect(() => {
//     if (isError) {
//       console.error('Key generation error:', {
//         status,
//         error: keys,
//       })
//     }
//   }, [isError, status, keys])

//   const handleGenerateNow = () => {
//     setGenerateNow(true)
//     onKeysGenerated(true)
//   }

//   return (
//     <div>
//       <CAlert color="info" className="mt-3">
//         <div className="flex items-start">
//           <div className="w-full">
//             {!showPublicKeyDisplay && (
//               <div className="w-full">
//                 <p className="font-medium mb-2">
//                   <Key className="inline-block mr-2 h-4 w-4" />
//                   Temporary secure keys (30-day validity)
//                 </p>

//                 <p className="text-sm mb-3">
//                   We'll generate a secure key pair for initial access. You can replace these with
//                   your own CA-generated keys before expiry.
//                 </p>

//                 <ul className="list-disc pl-5 mt-2 text-sm space-y-2">
//                   <li className="flex items-start">
//                     <Shield className="inline-block mr-2 h-4 w-4 flex-shrink-0" />A public key for
//                     data encryption
//                   </li>
//                   <li className="flex items-start">
//                     <Shield className="inline-block mr-2 h-4 w-4 flex-shrink-0" />A private key for
//                     data decryption (keep secure!)
//                   </li>
//                 </ul>

//                 <div className="mt-3">
//                   <button
//                     type="button"
//                     disabled={isLoading}
//                     onClick={handleGenerateNow}
//                     className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {isLoading ? (
//                       <Loader className="animate-spin mr-2 h-4 w-4" />
//                     ) : (
//                       <Key className="mr-2 h-4 w-4" />
//                     )}
//                     {isLoading ? 'Generating...' : 'Generate Keys'}
//                   </button>
//                 </div>
//               </div>
//             )}

//             {isError && (
//               <p className="text-red-500 text-sm mt-2">
//                 Failed to generate keys. Please try again.
//               </p>
//             )}

//             {/* Show PublicKeyDisplay only after successful generation */}
//             {showPublicKeyDisplay && (
//               <div className="mt-4">
//                 <PublicKeyDisplay
//                   publicKey={keys.client_public_key}
//                   register={register}
//                   //   isEditing={false}
//                 />
//                 <PrivateKeyReveal
//                   privateKey={keys.client_private_key}
//                   onPrivateKeyCopied={onPrivateKeyCopied}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </CAlert>
//     </div>
//   )
// }

// export default GenerateClientKeys

import React, { useEffect, useState } from 'react'
import { Info, Key, Shield, Loader } from 'lucide-react'
import { CAlert } from '@coreui/react'
import { useGenerateClientKeys } from '@src/hooks/useApiHooks'
import PublicKeyDisplay from './PublicKeyDisplay'
import PrivateKeyReveal from './PrivateKeyReveal'

const GenerateClientKeys = ({
  onKeysGenerated,
  register,
  onPrivateKeyCopied,
  setValue,
  shouldClear,
}) => {
  const [generateNow, setGenerateNow] = useState(false)
  const { keys, status, isLoading, isError } = useGenerateClientKeys(generateNow)
  const showPublicKeyDisplay = status === 'success' && keys?.client_public_key

  // Effect to update form when keys are generated
  useEffect(() => {
    if (status === 'success' && keys?.client_public_key) {
      onKeysGenerated(keys) // Pass the entire keys object
      setValue('public_key', keys.client_public_key)
    }
  }, [status, keys, setValue, onKeysGenerated])

  // Effect to handle clearing
  useEffect(() => {
    if (shouldClear) {
      setGenerateNow(false)
      onKeysGenerated(null) // Pass null to clear keys
      onPrivateKeyCopied(false)
      setValue('public_key', '') // Clear the form field
    }
  }, [shouldClear, onKeysGenerated, onPrivateKeyCopied, setValue])

  // Effect to log errors
  useEffect(() => {
    if (isError) {
      console.error('Key generation error:', {
        status,
        error: keys,
      })
    }
  }, [isError, status, keys])

  const handleGenerateNow = () => {
    setGenerateNow(true)
    // onKeysGenerated(true)
  }

  return (
    <div>
      <CAlert color="info" className="mt-3">
        <div className="flex items-start">
          <div className="w-full">
            {!showPublicKeyDisplay && (
              <div className="w-full">
                <p className="font-medium mb-2">
                  <Key className="inline-block mr-2 h-4 w-4" />
                  Temporary secure keys (30-day validity)
                </p>

                <p className="text-sm mb-3">
                  We'll generate a secure key pair for initial access. You can replace these with
                  your own CA-generated keys before expiry.
                </p>

                <ul className="list-disc pl-5 mt-2 text-sm space-y-2">
                  <li className="flex items-start">
                    <Shield className="inline-block mr-2 h-4 w-4 flex-shrink-0" />A public key for
                    data encryption
                  </li>
                  <li className="flex items-start">
                    <Shield className="inline-block mr-2 h-4 w-4 flex-shrink-0" />A private key for
                    data decryption (keep secure!)
                  </li>
                </ul>

                <div className="mt-3">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleGenerateNow}
                    className="flex items-center px-4 py-2 bg-[#176BB1] text-white rounded hover:bg-[#145d9e] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <Loader className="animate-spin mr-2 h-4 w-4" />
                    ) : (
                      <Key className="mr-2 h-4 w-4" />
                    )}
                    {isLoading ? 'Generating...' : 'Generate Keys'}
                  </button>
                </div>
              </div>
            )}

            {isError && (
              <p className="text-red-500 text-sm mt-2">
                Failed to generate keys. Please try again.
              </p>
            )}

            {/* Show PublicKeyDisplay only after successful generation */}
            {showPublicKeyDisplay && (
              <div className="mt-4">
                <PublicKeyDisplay publicKey={keys.client_public_key} register={register} />
                <PrivateKeyReveal
                  privateKey={keys.client_private_key}
                  onPrivateKeyCopied={onPrivateKeyCopied}
                />
              </div>
            )}
          </div>
        </div>
      </CAlert>
    </div>
  )
}

export default GenerateClientKeys
