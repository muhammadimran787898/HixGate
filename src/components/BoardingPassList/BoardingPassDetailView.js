import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  CCard,
  CCardBody,
  CSpinner,
  CButton,
  CCardHeader,
  CRow,
  CCol,
  CTooltip,
} from '@coreui/react'
import { cilLockLocked, cilLockUnlocked, cilCopy, cilExternalLink } from '@coreui/icons'
import { useAtom, useAtomValue } from 'jotai'
import { decryptRSA } from '@src/utils/Decrypt'
import { formatDate, calculateDaysRemaining, calculateExpiryDate } from '@src/utils/FormatDate'
import { extractUserError } from '@src/utils/ExractErrors'
import PrivateKeyReveal from './PrivateKeyReveal'
import { settingsAtoms } from '@src/state/atoms/index'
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

import { toastNotification } from '@src/utils/ToastNotifications'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'
import ReadMoreReadLess from 'react-read-more-read-less'
import { generateJWT } from '@src/utils/JWTGenerator'
import CIcon from '@coreui/icons-react'
import CredentialsDisplay from '../credentialsDisplay/CredentialsDisplay'
import { useEditBoardingPass } from '@src/hooks/useBoardingPass'
import { facilityAtoms } from '@src/state/atoms/index'
import PublicKeyDisplay from './PublicKeyDisplay'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const BoardingPassDetails = () => {
  const { id } = useParams()
  const { generalSettingsAtom } = settingsAtoms
  const generalSettings = useAtomValue(generalSettingsAtom)
  const UATBaseUrl = generalSettings?.uat_interoperability_base_url
  const PRODBaseUrl = generalSettings?.production_interoperability_base_url

  const { globalUserBoardingPassesAtom } = facilityAtoms
  const [pass, setPass] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [showCredentials, setShowCredentials] = useState(false)
  const [decryptedPassword, setDecryptedPassword] = useState(null)
  const [decryptedSecret, setDecryptedSecret] = useState(null)
  const [decrypting, setDecrypting] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [baseURL, setBaseURL] = useState('')
  const { register, handleSubmit, setValue } = useForm()

  const uatPrivateKey = `-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIJANUE+RrD9PNuMA0GCSqGSIb3DQEBCwUAMEUxCzAJBgNV
BAYTAkNOMQswCQYDVQQIDAJCRzELMAkGA1UEBwwCQkgxEjAQBgNVBAoMCU15Q29t
cGFueTEUMBIGA1UEAwwLZXhhbXBsZS5jb20wHhcNMjMwOTE3MDY1NzEzWhcNMjQw
OTE2MDY1NzEzWjBFMQswCQYDVQQGEwJDTjELMAkGA1UECAwCQkcxCzAJBgNVBAcM
AkJIMRIwEAYDVQQKDAlNeUNvbXBhbnkxFDASBgNVBAMMC2V4YW1wbGUuY29tMIIB
IjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtAhG0UpRuRfQlj56aGmPEB4A
lE/JkxTWWpJha6zhC4JXrFeyF9hMept43hcTCai+dDl9oai/ndhXor5ciLlcvDOj
tV3ymsjrPeF3DdS1vq7+VRNp5CjdLSPBtmdNnax3RkLwvGuOkOhNzBn6CdHrwwQe
3SuHE5qBQDd0p77nXNDqGcvMByELpBLztbq7aiT1cT7vYBXbD3gv5ABK6UHoOmUV
FqWacvPhJoz9JrUvUKp6PcaDvYhrlzLwyQmUtHlKTKhQ3LsIrsI4nlPTfsSVjQAs
nZxVp2fP+AA3Z11wrq2Op/UflRxiJEPjT/6AE+J+n6XE2GH3J5TUtKH9GHJ7MwID
AQABo1AwTjAdBgNVHQ4EFgQUyx+JuW6WwM4FbiRSQGe5Th58DoMwHwYDVR0jBBgw
FoAUyx+JuW6WwM4FbiRSQGe5Th58DoMwDAYDVR0TBAUwAwEB/zANBgkqhkiG9w0B
AQsFAAOCAQEAEDxTSCYUXLJn4VWzRaVD/yZVC4BlGP9iYaOBr45dD69IXl/4Y30R
zqazLSA6YAXWBOJfCdphXGpF9e5xbw9Gi3fsHndLO2AkcE7SHUEUTykGhVz+PPQT
EY6G5mZfjKnpQupz8VbKoFbLt94gPn1TxRwrn0A2toLTze2InTw7PAvbXfzGMdA5
zpXpx5efqA7/j9z7C7G6K7c7DofAySPS3RPi8WnLgPvCVOzH9IKCexyC6D4WwF1H
C1tXZaFfRiV9KhZnBkxtRHa2bKcmuUVknkK90TuxkHb9PAdFgH3fF9lC8Zh9OR4O
kwjxUE9LR1UO/Amtdb2EhdZZN2jtDETrJg==
-----END CERTIFICATE-----`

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

  console.log(pass)
  useEffect(() => {
    const findBoardingPass = () => {
      const foundPass = userBoardingPasses.find((p) => p.name === id)
      setPass(foundPass || null)
      setLoading(false)
      baseURLSetter(foundPass)
    }

    if (userBoardingPasses.length > 0) {
      findBoardingPass()
      // console.log('userBoardingPasses', userBoardingPasses)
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
    if (!showCredentials && (!decryptedPassword || !decryptedSecret) && pass) {
      setDecrypting(true)
      try {
        let decryptedPass = 'Key not available'
        let decryptedSec = 'Secret not available'
        if (pass.password && pass.password.trim() !== '') {
          decryptedPass = await decryptRSA(pass.password)
        }

        if (pass.client_secret && pass.client_secret.trim() !== '') {
          decryptedSec = await decryptRSA(pass.client_secret)
        }
        setDecryptedPassword(decryptedPass)
        setDecryptedSecret(decryptedSec)
      } catch (error) {
        console.error('Failed to decrypt credentials:', error)
        toastNotification('Failed to decrypt credentials: ' + error.message, 'error')
        setShowCredentials(false)
      } finally {
        setDecrypting(false)
      }
    }
    setShowCredentials(!showCredentials)
  }

  const baseURLSetter = (currentPass) => {
    if (currentPass.authorization_type === 'P') {
      setBaseURL(PRODBaseUrl)
    } else {
      setBaseURL(UATBaseUrl)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toastNotification('Copied to clipboard!', 'success')
  }

  const { editPass } = useEditBoardingPass()
  const onSubmit = async (data) => {
    const requestData = {
      ...data,
      name: pass.name,
    }
    const active_auth =
      import.meta.env.VITE_MODE == 'development'
        ? `token ${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_UAT_HIECASTLE_ADMIN_SECRET}`
        : `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`
    try {
      setLoading(true)

      const response = await editPass(pass.name, requestData)
      setPass(response.data.data)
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
            {pass && (
              <PublicKeyDisplay
                publicKey={pass.public_key}
                isEditing={isEditing}
                register={register}
              />
            )}

            {pass && pass.authorization_type === 'U' && (
              <PrivateKeyReveal privateKey={uatPrivateKey} boardingPassName={pass.name || ''} />
            )}

            {pass && pass.authorization_type === 'P' && pass.public_key_hie && (
              <PublicKeyDisplay
                title={'HIE Public Key'}
                publicKey={pass.public_key_hie}
                register={register}
              />
            )}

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
          <CredentialsDisplay
            pass={pass}
            baseURL={baseURL}
            showCredentials={showCredentials}
            decryptedPassword={decryptedPassword}
            decryptedSecret={decryptedSecret}
            handleShowCredentials={handleShowCredentials}
            copyToClipboard={copyToClipboard}
          />
        )}

        <div className="flex justify-end">
          <p className="text-sm mt-4">Last Modified: {formatDate(pass.modified)}</p>
        </div>
      </CCardBody>
    </CCard>
  )
}

export default BoardingPassDetails
