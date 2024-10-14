import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { CCard, CCardBody, CSpinner, CButton } from '@coreui/react'
import { useAtom } from 'jotai'
import { decryptRSA } from '@src/utils/Decrypt'
import { formatDate, calculateDaysRemaining, calculateExpiryDate } from '@src/utils/FormatDate'
import { extractUserError } from '@src/utils/ExractErrors'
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
  Edit,
  Save,
  XCircle,
  X,
} from 'lucide-react'
import { globalUserBoardingPassesAtom } from '@src/components/atoms/Atoms'
import { toastNotification } from '@src/utils/ToastNotifications'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'
import ReadMoreReadLess from 'react-read-more-read-less'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const BoardingPassDetails = () => {
  const { id } = useParams()
  const [pass, setPass] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [showCredentials, setShowCredentials] = useState(false)
  const [decryptedPassword, setDecryptedPassword] = useState(null)
  const [decrypting, setDecrypting] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const { register, handleSubmit, setValue } = useForm()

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

  useEffect(() => {
    if (pass) {
      setValue('base_url', pass.base_url)
      setValue('validate_url', pass.validate_url)
      setValue('callback_url', pass.callback_url)
      setValue('public_key', pass.public_key)
      setValue('private_key', pass.private_key)
    }
  }, [pass, setValue])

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
  const onSubmit = async (data) => {
    const requestData = {
      ...data,
      name: pass.name,
    }
    try {
      setLoading(true)
      const response = await axios.put(
        `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle-direct/api/resource/Boarding Pass/${pass.name}`,
        // `${import.meta.env.VITE_PROD_PROXY_BASE_URL}/hiecastle/hixgate-update-boarding-pass`,
        requestData,
        {
          headers: {
            Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
            // Authorization: `Basic ${encodedCredentials}`,
            // Authorization: `Bearer ${await generateJWT()}`,
          },
        },
      )
      // console.log(response)
      setPass(response.data.data)
      toastNotification('Changes saved successfully', 'success')
    } catch (error) {
      console.error('Failed to edit boarding passes:', error)
      const errorMessage = extractUserError(error)
      toastNotification(errorMessage, 'error')
    } finally {
      setLoading(false)
      setIsEditing(false)
    }
  }

  const handleEditSaveClick = () => {
    if (isEditing) {
      handleSubmit(onSubmit)()
    } else {
      setIsEditing(true)
    }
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
    <CCard className="border-0 shadow-sm w-5/6 mx-auto">
      <CCardBody className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-[#176BB1] flex items-center">
            <Ticket className="mr-2 text-[#176BB1]" size={24} />
            {pass.pass_id} Details
          </h3>
          {pass.workflow_state !== 'Approved' ? (
            <div className="flex">
              {isEditing ? (
                <CButton
                  onClick={() => setIsEditing(false)}
                  className="text-[#176BB1] bg-white flex items-center border-1 border-[#176BB1] transition-colors duration-200 mr-3"
                  style={{
                    '--cui-btn-hover-bg': '#145d9e',
                    '--cui-btn-hover-border-color': '#145d9e',
                    '--cui-btn-hover-color': '#176BB1',
                  }}
                >
                  <XCircle size={18} />
                  <span className="ml-2">Cancel</span>
                </CButton>
              ) : null}
              <CButton
                onClick={handleEditSaveClick}
                className="bg-[#176BB1] text-white flex items-center hover:bg-[#145d9e] transition-colors duration-200"
                style={{
                  '--cui-btn-hover-bg': '#145d9e',
                  '--cui-btn-hover-border-color': '#145d9e',
                  '--cui-btn-hover-color': 'white',
                }}
              >
                {isEditing ? <Save size={18} /> : <Edit size={18} />}
                <span className="ml-2">{isEditing ? 'Save' : 'Edit'}</span>
              </CButton>
            </div>
          ) : null}
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <User className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Pass ID:</strong> {pass.name}
              </p>
              <p className="flex items-center text-gray-700">
                <FileText className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Organization:</strong> {pass.organization}
              </p>
              <p className="flex items-center">
                <AlertCircle className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Status:</strong>
                <span
                  className={`font-semibold px-4 py-1 rounded-full ${getStatusColor(pass.workflow_state).bg} ${getStatusColor(pass.workflow_state).text}`}
                >
                  {capitalizeFirstLetter(pass.workflow_state)}
                </span>
              </p>

              <p className="flex items-center text-gray-700">
                <Calendar className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Created On:</strong> {formatDate(pass.creation)}
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <Lock className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Auth Type:</strong>{' '}
                {pass.authorization_type === 'U' ? 'UAT' : 'Production'}
              </p>
              <p className="flex items-center text-gray-700">
                <Package className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">Package:</strong> {pass.package}
              </p>
              <p className="flex items-center text-gray-700">
                <Server className="mr-2 text-[#176BB1]" size={18} />
                <strong className="mr-2">System Name:</strong> {pass.system_name}
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-start mb-3">
              <Globe className="mr-2 text-[#176BB1] mt-1" size={18} />
              <div className="flex-grow">
                <strong>Base URL:</strong>
                {isEditing ? (
                  <input {...register('base_url')} className="w-full mt-1 p-2 border rounded" />
                ) : (
                  <span className="block mt-1">{pass.base_url}</span>
                )}
              </div>
            </div>
            <div className="flex items-start mb-3">
              <Globe className="mr-2 text-[#176BB1] mt-1" size={18} />
              <div className="flex-grow">
                <strong>Validate URL:</strong>
                {isEditing ? (
                  <input {...register('validate_url')} className="w-full mt-1 p-2 border rounded" />
                ) : (
                  <span className="block mt-1">{pass.validate_url}</span>
                )}
              </div>
            </div>
            <div className="flex items-start mb-3">
              <Globe className="mr-2 text-[#176BB1] mt-1" size={18} />
              <div className="flex-grow">
                <strong>Callback URL:</strong>
                {isEditing ? (
                  <input {...register('callback_url')} className="w-full mt-1 p-2 border rounded" />
                ) : (
                  <span className="block mt-1">{pass.callback_url}</span>
                )}
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-start mb-3">
              <Lock className="mr-2 text-[#176BB1] mt-1" size={18} />
              <div className="flex-grow">
                <strong>Public Key:</strong>
                {isEditing ? (
                  <textarea
                    {...register('public_key')}
                    className="w-full mt-1 p-2 border rounded"
                    rows="6"
                  />
                ) : (
                  <div className="block mt-1 break-all text-md">
                    <ReadMoreReadLess
                      charLimit={200}
                      readMoreText={'See more'}
                      readLessText={'See less'}
                      readMoreClassName="text-[#176BB1] hover:text-[#145d9e] underline cursor-pointer"
                      readLessClassName="text-[#176BB1] hover:text-[#145d9e] underline cursor-pointer"
                    >
                      {pass.public_key}
                    </ReadMoreReadLess>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-start mb-3">
              <Lock className="mr-2 text-[#176BB1] mt-1" size={18} />
              <div className="flex-grow">
                <strong>Signed Certificate:</strong>
                {isEditing ? (
                  <textarea
                    {...register('private_key')}
                    className="w-full mt-1 p-2 border rounded"
                    rows="6"
                  />
                ) : (
                  <div className="block mt-1 break-all">
                    <ReadMoreReadLess
                      charLimit={200}
                      readMoreText={'Read more'}
                      readLessText={'Read less'}
                      readMoreClassName="text-[#176BB1] hover:text-[#145d9e] underline cursor-pointer"
                      readLessClassName="text-[#176BB1] hover:text-[#145d9e] underline cursor-pointer"
                    >
                      {pass.private_key}
                    </ReadMoreReadLess>
                  </div>
                )}
              </div>
            </div>
            <p className="text-gray-700 flex items-start mb-3">
              <Calendar className="mr-2 text-[#176BB1] mt-1" size={18} />
              <span>
                <strong>Expiry Date:</strong>{' '}
                <span className="break-all">{formatDate(calculateExpiryDate(pass.creation))}</span>
              </span>
            </p>
          </div>
        </form>

        {pass.workflow_state === 'Approved' && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-semibold mb-2 text-[#176BB1]">Credentials</h4>
            <div className="flex">
              <div className="space-y-2 w-1/2">
                <p className="flex items-center">
                  <strong className="mr-2">Base URL:</strong>
                  {pass.authorization_type === 'P' ? (
                    <a
                      href="https://hie.paperless.co.ke"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-md"
                    >
                      hie.paperless.co.ke
                    </a>
                  ) : pass.authorization_type === 'U' ? (
                    <a
                      href="https://sandbox.kenya-hie.health"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      sandbox.kenya-hie.health
                    </a>
                  ) : (
                    'No base URL available'
                  )}
                </p>
                <p className="flex items-center">
                  <strong className="mr-2">Username:</strong>
                  <span>{showCredentials ? pass.username : '*'.repeat(12)}</span>
                  {showCredentials && (
                    <Copy
                      className="ml-2 cursor-pointer text-[#176BB1]"
                      size={16}
                      onClick={() => copyToClipboard(pass.username)}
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
                      onClick={() => copyToClipboard(decryptedPassword)}
                    />
                  )}
                </p>
              </div>
              <div className="space-y-2 w-1/2">
                <p className="flex items-center">
                  <strong className="mr-2">Base URL:</strong>
                  {pass.authorization_type === 'P' ? (
                    <a
                      href="https://api.dha.go.ke"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-md"
                    >
                      https://api.dha.go.ke
                    </a>
                  ) : pass.authorization_type === 'U' ? (
                    <a
                      href="https://api.dha.go.ke"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      api.dha.go.ke
                    </a>
                  ) : (
                    'No base URL available'
                  )}
                </p>
                <p className="flex items-center">
                  <strong className="mr-2">Key:</strong>
                  <span>{showCredentials ? pass.username : '*'.repeat(12)}</span>
                  {showCredentials && (
                    <Copy
                      className="ml-2 cursor-pointer text-[#176BB1]"
                      size={16}
                      onClick={() => copyToClipboard(pass.username)}
                    />
                  )}
                </p>
                <p className="flex items-center">
                  <strong className="mr-2">Secret:</strong>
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
                      onClick={() => copyToClipboard(decryptedPassword)}
                    />
                  )}
                </p>
              </div>
            </div>

            <CButton
              className="mt-4 w-full bg-[#176BB1] text-white"
              onClick={handleShowCredentials}
              style={{
                '--cui-btn-hover-bg': '#145d9e',
                '--cui-btn-hover-border-color': '#145d9e',
                '--cui-btn-hover-color': '#176BB1',
              }}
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
        <div className="flex justify-end">
          <p className="text-sm mt-4">Last Modified: {formatDate(pass.modified)}</p>
        </div>
      </CCardBody>
    </CCard>
  )
}

export default BoardingPassDetails
// {
//   "name": "DHABP00168",
//   "creation": "2024-09-24 12:29:51.057130",
//   "modified": "2024-09-24 12:29:51.057130",
//   "modified_by": "api@castle.com",
//   "owner": "api@castle.com",
//   "docstatus": 0,
//   "organization": "CRECIA MEDICAL CLINIC",
//   "system_name": "Funsoft HMIS",
//   "base_url": "example.com/api/method/validate.class.func_name",
//   "authorization_type": "P",
//   "validate_url": "https://hrs.com/validate",
//   "callback_url": "hrs.com/confirm",
//   "package": "Kenya Digital Health Superhighway",
//   "interoperability_layer": "",
//   "public_key": "PUBLIC KEY",
//   "private_key": "SIGNED CERTIFICATE",
//   "client_id": "",
//   "client_secret": "",
//   "username": "",
//   "password": "",
//   "hie_developer": "michellemwangim@gmail.com",
//   "workflow_state": "Draft",
//   "system_installed": "Yes",
//   "pass_id": "DHABP00168",
//   "products": []
// }
