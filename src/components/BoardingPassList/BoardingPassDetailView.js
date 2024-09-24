import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CCard, CCardBody, CSpinner, CButton } from '@coreui/react'
import { useAtom } from 'jotai'
import { decryptRSA } from '@src/utils/Decrypt'
import {
  Ticket,
  User,
  FileText,
  AlertCircle,
  Globe,
  Lock,
  Package,
  Server,
  Calendar,
  Eye,
  EyeOff,
  Copy,
} from 'lucide-react'
import { globalUserBoardingPassesAtom } from '@src/components/atoms/Atoms'
import { toastNotification } from '@src/utils/ToastNotifications'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const BoardingPassDetails = () => {
  const { id } = useParams()
  const [pass, setPass] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [showCredentials, setShowCredentials] = useState(false)
  const [decryptedPassword, setDecryptedPassword] = useState(null)
  const [decrypting, setDecrypting] = useState(false)

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'draft':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          dot: 'bg-yellow-500',
        }
      case 'pending':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-800',
          dot: 'bg-blue-500',
        }
      case 'approved':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          dot: 'bg-green-500',
        }
      case 'cancelled':
        return {
          bg: 'bg-red-100',
          text: 'text-red-800',
          dot: 'bg-red-500',
        }
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          dot: 'bg-gray-500',
        }
    }
  }

  // console.log(pass)
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  useEffect(() => {
    const findBoardingPass = () => {
      const foundPass = userBoardingPasses.find((p) => p.name === id)
      setPass(foundPass || null)
      setLoading(false)
    }

    if (userBoardingPasses.length > 0) {
      findBoardingPass()
    } else {
      setLoading(false)
    }
  }, [id, userBoardingPasses])

  const handleShowCredentials = async () => {
    if (!showCredentials && !decryptedPassword && pass) {
      setDecrypting(true)
      try {
        // console.log('Attempting to decrypt password for pass:', pass.pass_id)
        // console.log('Encrypted password:', pass.password) // Log the encrypted password

        const decrypted = await decryptRSA(pass.password)

        // console.log('Decryption result:', decrypted) // Log the result of decryption

        if (decrypted) {
          // console.log('Password decrypted successfully')
          setDecryptedPassword(decrypted)
          // console.log('Decrypted password:', decrypted)
        } else {
          throw new Error('Decryption returned null or undefined')
        }
      } catch (error) {
        console.error('Failed to decrypt password:', error)
        console.error('Error details:', error.message)
        console.error('Error stack:', error.stack)
        toastNotification('Failed to decrypt password: ' + error.message, 'error')
        setShowCredentials(false)
      } finally {
        setDecrypting(false)
      }
    }
    setShowCredentials(!showCredentials)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toastNotification('Copied to clipboard!', 'success')
  }

  if (loading) {
    return (
      <CCard className="border-0 shadow-lg w-5/6 m-auto">
        <CCardBody className="p-6">
          <CSpinner color="primary" />
        </CCardBody>
      </CCard>
    )
  }

  if (!pass) {
    return (
      <CCard className="border-0 shadow-lg w-5/6 m-auto">
        <CCardBody className="p-6">
          <div>Boarding pass not found</div>
        </CCardBody>
      </CCard>
    )
  }

  return (
    <CCard className="border-0 shadow-sm w-5/6 m-auto">
      <CCardBody className="p-6">
        <h3 className="text-xl font-bold mb-6 text-[#176BB1] flex items-center">
          <Ticket className="mr-2 text-[#176BB1]" size={24} />
          {pass.pass_id} Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <p className="flex items-center text-gray-700">
              <User className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Pass ID:</strong> {pass.pass_id}
            </p>
            <p className="flex items-center text-gray-700">
              <FileText className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Organization:</strong> {pass.organization}
            </p>
            <p className="flex items-center">
              <AlertCircle className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Status:</strong>
              {(() => {
                const statusColors = getStatusColor(pass.workflow_state)
                return (
                  <>
                    <span
                      className={`font-semibold px-4 py-1 rounded-full ${statusColors.bg} ${statusColors.text}`}
                    >
                      {/* <span className={`w-2 h-2 mr-1.5 rounded-full ${statusColors.dot}`}></span> */}
                      {capitalizeFirstLetter(pass.workflow_state)}
                    </span>
                  </>
                )
              })()}
            </p>
            <p className="flex items-center text-gray-700">
              <Server className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">System Name:</strong> {pass.system_name}
            </p>
          </div>
          <div className="space-y-4">
            <p className="flex items-center text-gray-700">
              <Globe className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Base URL:</strong> {pass.base_url}
            </p>
            <p className="flex items-center text-gray-700">
              <Lock className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Auth Type:</strong>{' '}
              {pass.authorization_type === 'U' ? 'Username/Password' : 'Other'}
            </p>
            <p className="flex items-center text-gray-700">
              <Package className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Package:</strong> {pass.package}
            </p>
            <p className="flex items-center text-gray-700">
              <Calendar className="mr-2 text-[#176BB1]" size={18} />
              <strong className="mr-2">Created On:</strong> {formatDate(pass.creation)}
            </p>
          </div>
        </div>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-700 flex items-start">
            <strong className="mr-2 mt-1">
              <Globe className="mr-2 text-[#176BB1]" size={18} />
            </strong>
            <span>
              <strong>Validate URL:</strong> {pass.validate_url}
            </span>
          </p>
          <p className="text-gray-700 flex items-start">
            <strong className="mr-2 mt-1">
              <Globe className="mr-2 text-[#176BB1]" size={18} />
            </strong>
            <span>
              <strong>Callback URL:</strong> {pass.callback_url}
            </span>
          </p>
        </div>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-700 flex items-start">
            <strong className="mr-2 mt-1">
              <Lock className="mr-2 text-[#176BB1]" size={18} />
            </strong>
            <span>
              <strong>Public Key:</strong> <span className="break-all">{pass.public_key}</span>
            </span>
          </p>
          <p className="text-gray-700 flex items-start">
            <strong className="mr-2 mt-1">
              <Lock className="mr-2 text-[#176BB1]" size={18} />
            </strong>
            <span>
              <strong>Private Key:</strong> <span className="break-all">{pass.private_key}</span>
            </span>
          </p>
        </div>

        {pass.workflow_state === 'Approved' && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-semibold mb-2 text-[#176BB1]">Credentials</h4>
            <div className="space-y-2">
              <p className="flex items-center">
                <strong className="mr-2">Username:</strong>
                <span>{showCredentials ? pass.username : '*'.repeat(12)}</span>
                {showCredentials && (
                  <Copy
                    className="ml-2 cursor-pointer text-[#176BB1]"
                    size={16}
                    onClick={() => {
                      copyToClipboard(pass.username)
                      toastNotification('Username copied to clipboard!', 'success')
                    }}
                  />
                )}
              </p>
              <p className="flex items-center">
                <strong className="mr-2">Password:</strong>
                <span>
                  {showCredentials
                    ? decryptedPassword
                      ? decryptedPassword
                      : 'Decrypting...'
                    : '*'.repeat(12)}
                </span>
                {showCredentials && decryptedPassword && (
                  <Copy
                    className="ml-2 cursor-pointer text-[#176BB1]"
                    size={16}
                    onClick={() => {
                      copyToClipboard(decryptedPassword)
                      toastNotification('Password copied to clipboard!', 'success')
                    }}
                  />
                )}
              </p>
            </div>
            <CButton
              className="mt-4 w-full"
              onClick={handleShowCredentials}
              style={{ backgroundColor: '#176BB1', color: 'white' }}
            >
              {showCredentials ? (
                <div className="flex justify-center items-center">
                  Hide Credentials <EyeOff className="ml-2" size={18} />
                </div>
              ) : (
                <div className="flex justify-center items-center">
                  Show Credentials <Eye className="ml-2" size={18} />
                </div>
              )}
            </CButton>
          </div>
        )}
      </CCardBody>
    </CCard>
  )
}

export default BoardingPassDetails
