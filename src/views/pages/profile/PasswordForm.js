import React, { useState, useEffect } from 'react'
import { Lock, Save } from 'lucide-react'
import { CCallout, CButton } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCopy, cilShieldAlt, cilCheck } from '@coreui/icons'
import { enforcePasswordPolicy, generateStrongPassword } from '@src/utils/EnforcePasswordPolicy'

const PasswordForm = ({
  register,
  errors,
  isReadOnly,
  onSubmit,
  onCancel,
  handleSubmit,
  getValues,
}) => {
  const [copied, setCopied] = useState(false)
  const [suggestedStrongPassword, setSuggestedStrongPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const handleCopy = () => {
    navigator.clipboard.writeText(suggestedStrongPassword)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const suggestedPassword = generateStrongPassword()
    setSuggestedStrongPassword(suggestedPassword)
  }, [])

  const validatePassword = (value) => {
    const error = enforcePasswordPolicy(value)
    setPasswordError(error || '')
    return !error || error
  }

  const validateConfirmPassword = (value) => {
    return value === getValues('newPassword') || 'Passwords do not match'
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
            Current Password
          </label>
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('currentPassword', { required: !isReadOnly })}
              type="password"
              id="currentPassword"
              readOnly={isReadOnly}
              className={`pl-10 block w-full rounded-md border ${
                errors.currentPassword
                  ? 'border-red-500'
                  : isReadOnly
                    ? 'border-gray-200 bg-gray-50'
                    : 'border-gray-300'
              } py-2.5 focus:border-blue-500 focus:ring-blue-500`}
            />
          </div>
          {errors.currentPassword && (
            <p className="mt-1 text-sm text-red-600">Current Password is required</p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('newPassword', {
                required: !isReadOnly,
                validate: validatePassword,
              })}
              type="password"
              id="newPassword"
              readOnly={isReadOnly}
              className={`pl-10 block w-full rounded-md border ${
                errors.newPassword
                  ? 'border-red-500'
                  : isReadOnly
                    ? 'border-gray-200 bg-gray-50'
                    : 'border-gray-300'
              } py-2.5 focus:border-blue-500 focus:ring-blue-500`}
            />
          </div>
          {passwordError && <p className="mt-1 text-sm text-red-600">{passwordError}</p>}
        </div>

        <div className="relative">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
            Confirm New Password
          </label>
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register('confirmPassword', {
                required: !isReadOnly,
                validate: validateConfirmPassword,
              })}
              type="password"
              id="confirmPassword"
              readOnly={isReadOnly}
              className={`pl-10 block w-full rounded-md border ${
                errors.confirmPassword
                  ? 'border-red-500'
                  : isReadOnly
                    ? 'border-gray-200 bg-gray-50'
                    : 'border-gray-300'
              } py-2.5 focus:border-blue-500 focus:ring-blue-500`}
            />
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>
      </div>

      {!isReadOnly && suggestedStrongPassword && (
        <CCallout color="info" className="mt-1 mb-1">
          <div className="flex items-center mb-2">
            <CIcon icon={cilShieldAlt} size="xl" className="text-primary mr-2" />
            <h6 className="mb-0 text-sm font-medium">Suggested Strong Password</h6>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <code className="bg-light p-2 rounded text-sm mb-2 sm:mb-0">
              {suggestedStrongPassword}
            </code>
            <CButton
              color={copied ? 'success' : 'primary'}
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="mt-2 sm:mt-0 sm:ml-3 w-full sm:w-auto"
            >
              <CIcon icon={copied ? cilCheck : cilCopy} size="sm" className="mr-1" />
              {copied ? 'Copied' : 'Copy'}
            </CButton>
          </div>
        </CCallout>
      )}

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md">
        <h3 className="font-medium text-blue-700">Password Requirements</h3>
        <ul className="mt-2 text-sm text-[#176BB1] space-y-1 list-disc list-inside">
          <li>Minimum 8 characters</li>
          <li>At least one uppercase letter</li>
          <li>At least one number</li>
          <li>At least one special character</li>
        </ul>
      </div>

      {!isReadOnly && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <Save className="mr-2 h-4 w-4" /> Save Password
          </button>
        </div>
      )}
    </form>
  )
}

export default PasswordForm
