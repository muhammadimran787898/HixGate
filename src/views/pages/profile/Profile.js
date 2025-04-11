import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useAtom } from 'jotai'
import { authAtoms } from '@src/state/atoms/authAtoms'
import { useFetchCurrentUserDetails } from '@src/hooks/useApiHooks'
import {
  User,
  Mail,
  Phone,
  Calendar,
  Save,
  Edit2,
  Lock,
  Users,
  Bell,
  MessageSquare,
  ChevronDown,
  Upload,
  Check,
} from 'lucide-react'

const ProfilePage = () => {
  const { currentUserEmailAtom } = authAtoms
  const [currentUserEmail] = useAtom(currentUserEmailAtom)
  const { userDetails } = useFetchCurrentUserDetails(currentUserEmail)

  const [isPersonalReadOnly, setIsPersonalReadOnly] = useState(true)
  const [isSecurityReadOnly, setIsSecurityReadOnly] = useState(true)
  const [isNotificationReadOnly, setIsNotificationReadOnly] = useState(true)
  const [isReadOnly, setIsReadOnly] = useState(true)
  const [activeTab, setActiveTab] = useState('personal')
  const [showSuccess, setShowSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (userDetails) {
      setValue('first_name', userDetails.first_name || '')
      setValue('middle_name', userDetails.middle_name || '')
      setValue('last_name', userDetails.last_name || '')
      setValue('email', userDetails.username || '')
      setValue('gender', userDetails.gender || '')
      setValue('creation', userDetails.creation_date || new Date().toISOString().split('T')[0])
      setValue('mobile_no', userDetails.mobile_no || '')
      setValue('organizations', userDetails.organizations?.join(', ') || '')

      // Notification default values
      setValue('emailNotifications', true)
      setValue('systemNotifications', true)
    }
  }, [userDetails, setValue])

  const handleProfileSubmit = (data) => {
    console.log('Profile submitted:', data)
    setIsPersonalReadOnly(true)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handlePasswordSubmit = (data) => {
    console.log('Password update submitted:', data)
    setIsSecurityReadOnly(true)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleNotificationsSubmit = (data) => {
    console.log('Notifications updated:', data)
    setIsNotificationReadOnly(true)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const FormField = ({
    icon,
    label,
    name,
    type = 'text',
    required = false,
    readOnly = isReadOnly,
  }) => (
    <div className="relative">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          {...register(name, { required: required && !readOnly })}
          type={type}
          id={name}
          readOnly={readOnly}
          className={`pl-10 block w-full rounded-md border ${errors[name] ? 'border-red-500' : readOnly ? 'border-gray-200 bg-gray-50' : 'border-gray-300'} 
            py-2.5 focus:border-blue-500 focus:ring-blue-500 transition duration-150 ${!readOnly && 'hover:border-gray-400'}`}
        />
      </div>
      {errors[name] && <p className="mt-1 text-sm text-red-600">{`${label} is required`}</p>}
    </div>
  )

  return (
    <div className="">
      {showSuccess && (
        <div className="fixed top-6 right-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-md z-50 animate-fade-in-out flex items-center">
          <Check className="h-5 w-5 mr-2" />
          Changes saved successfully!
        </div>
      )}

      <div className="bg-white border-b px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-white p-1 shadow-lg">
                <div className="h-full w-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {userDetails?.profile_image ? (
                    <img
                      src={userDetails.profile_image}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-12 w-12 text-gray-400" />
                  )}
                </div>
              </div>
              <button className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md hover:bg-gray-100">
                <Upload className="h-4 w-4 text-[#176BB1]" />
              </button>
            </div>
            <div className="ml-4">
              <h2 className="text-xl font-bold text-gray-800">
                {userDetails?.first_name} {userDetails?.last_name}
              </h2>
              <p className="text-gray-500">{userDetails?.username}</p>
            </div>
          </div>

          {/* Separate buttons per tab */}
          {activeTab === 'personal' && (
            <button
              onClick={() => setIsPersonalReadOnly(!isPersonalReadOnly)}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                isPersonalReadOnly
                  ? 'bg-white text-blue-700 hover:bg-blue-50'
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              {isPersonalReadOnly ? (
                <>
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit Profile
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Cancel Edit
                </>
              )}
            </button>
          )}

          {activeTab === 'security' && (
            <button
              onClick={() => setIsSecurityReadOnly(!isSecurityReadOnly)}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                isSecurityReadOnly
                  ? 'bg-white text-blue-700 hover:bg-blue-50'
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              {isSecurityReadOnly ? (
                <>
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit Password
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Cancel Edit
                </>
              )}
            </button>
          )}

          {activeTab === 'notifications' && (
            <button
              onClick={() => setIsNotificationReadOnly(!isNotificationReadOnly)}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                isNotificationReadOnly
                  ? 'bg-white text-blue-700 hover:bg-blue-50'
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              {isNotificationReadOnly ? (
                <>
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit Notifications
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Cancel Edit
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          {['personal', 'security', 'notifications'].map((tab) => (
            <button
              key={tab}
              className={`py-4 px-6 flex items-center font-medium text-sm border-b-2 ${
                activeTab === tab
                  ? 'border-blue-500 text-[#176BB1]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'personal' && <User className="mr-2 h-4 w-4" />}
              {tab === 'security' && <Lock className="mr-2 h-4 w-4" />}
              {tab === 'notifications' && <Bell className="mr-2 h-4 w-4" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </nav>
      </div>

      {/* Personal Info Form */}
      {activeTab === 'personal' && (
        <form onSubmit={handleSubmit(handleProfileSubmit)} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <FormField
              icon={<User className="h-5 w-5 text-gray-400" />}
              label="First Name"
              name="first_name"
              required
              readOnly={isPersonalReadOnly}
            />
            <FormField
              icon={<User className="h-5 w-5 text-gray-400" />}
              label="Last Name"
              name="last_name"
              required
              readOnly={isPersonalReadOnly}
            />
            <FormField
              icon={<Mail className="h-5 w-5 text-gray-400" />}
              label="Email Address"
              name="email"
              type="email"
              required
              readOnly={isPersonalReadOnly}
            />
            <FormField
              icon={<Phone className="h-5 w-5 text-gray-400" />}
              label="Mobile Number"
              name="mobile_no"
              readOnly={isPersonalReadOnly}
            />
            <div className="relative">
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  {...register('gender')}
                  id="gender"
                  disabled={isPersonalReadOnly}
                  className={`pl-10 block w-full rounded-md border ${
                    isPersonalReadOnly ? 'border-gray-200 bg-gray-50' : 'border-gray-300'
                  } py-2.5 focus:border-blue-500 focus:ring-blue-500 appearance-none pr-10`}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
            <FormField
              icon={<Calendar className="h-5 w-5 text-gray-400" />}
              label="Account Created"
              name="creation"
              type="date"
              readOnly={true}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="organizations" className="block text-sm font-medium text-gray-700 mb-1">
              Organizations
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Users className="h-5 w-5 text-gray-400" />
              </div>
              <textarea
                {...register('organizations')}
                id="organizations"
                readOnly={isPersonalReadOnly}
                rows={3}
                className={`pl-10 block w-full rounded-md border ${
                  isPersonalReadOnly ? 'border-gray-200 bg-gray-50' : 'border-gray-300'
                } py-2 focus:border-blue-500 focus:ring-blue-500`}
              />
            </div>
          </div>

          {!isPersonalReadOnly && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setIsPersonalReadOnly(true)}
                className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700 flex items-center"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </button>
            </div>
          )}
        </form>
      )}

      {/* Security Form */}
      {activeTab === 'security' && (
        <form onSubmit={handleSubmit(handlePasswordSubmit)} className="p-6 space-y-6">
          <FormField
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            label="Current Password"
            name="currentPassword"
            type="password"
            required={!isSecurityReadOnly}
            readOnly={isSecurityReadOnly}
          />
          <FormField
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            label="New Password"
            name="newPassword"
            type="password"
            required={!isSecurityReadOnly}
            readOnly={isSecurityReadOnly}
          />
          <FormField
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            required={!isSecurityReadOnly}
            readOnly={isSecurityReadOnly}
          />

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md">
            <h3 className="font-medium text-blue-700">Password Requirements</h3>
            <ul className="mt-2 text-sm text-[#176BB1] space-y-1 list-disc list-inside">
              <li>Minimum 8 characters</li>
              <li>At least one uppercase letter</li>
              <li>At least one number</li>
              <li>At least one special character</li>
            </ul>
          </div>

          {!isSecurityReadOnly && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setIsSecurityReadOnly(true)}
                className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700 flex items-center"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Password
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium flex items-center text-gray-900 mb-3">
                  <Mail className="mr-2 h-5 w-5 text-blue-500" />
                  Email Notifications
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <input
                      {...register('emailUpdates')}
                      type="checkbox"
                      id="emailUpdates"
                      disabled={isReadOnly}
                      className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="emailUpdates" className="ml-3 text-sm text-gray-700">
                      System updates and announcements
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      {...register('emailNotifications')}
                      type="checkbox"
                      id="emailNotifications"
                      disabled={isReadOnly}
                      className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="emailNotifications" className="ml-3 text-sm text-gray-700">
                      Account activity notifications
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium flex items-center text-gray-900 mb-3">
                  <MessageSquare className="mr-2 h-5 w-5 text-blue-500" />
                  System Notifications
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <input
                      {...register('systemNotifications')}
                      type="checkbox"
                      id="systemNotifications"
                      disabled={isReadOnly}
                      className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="systemNotifications" className="ml-3 text-sm text-gray-700">
                      In-app notifications
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      {...register('browserNotifications')}
                      type="checkbox"
                      id="browserNotifications"
                      disabled={isReadOnly}
                      className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                    />
                    <label htmlFor="browserNotifications" className="ml-3 text-sm text-gray-700">
                      Browser push notifications
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!isReadOnly && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={toggleEdit}
                className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700 flex items-center"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </button>
            </div>
          )}
        </form>
      )}

      {activeTab === 'notifications' && (
        <form onSubmit={handleSubmit(handleNotificationsSubmit)} className="p-6 space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium flex items-center text-gray-900 mb-3">
              <Mail className="mr-2 h-5 w-5 text-blue-500" /> Email Notifications
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  {...register('emailUpdates')}
                  type="checkbox"
                  id="emailUpdates"
                  disabled={isNotificationReadOnly}
                  className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="emailUpdates" className="ml-3 text-sm text-gray-700">
                  System updates and announcements
                </label>
              </div>
              <div className="flex items-center">
                <input
                  {...register('emailNotifications')}
                  type="checkbox"
                  id="emailNotifications"
                  disabled={isNotificationReadOnly}
                  className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="emailNotifications" className="ml-3 text-sm text-gray-700">
                  Account activity notifications
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium flex items-center text-gray-900 mb-3">
              <MessageSquare className="mr-2 h-5 w-5 text-blue-500" /> System Notifications
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  {...register('systemNotifications')}
                  type="checkbox"
                  id="systemNotifications"
                  disabled={isNotificationReadOnly}
                  className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="systemNotifications" className="ml-3 text-sm text-gray-700">
                  In-app notifications
                </label>
              </div>
              <div className="flex items-center">
                <input
                  {...register('browserNotifications')}
                  type="checkbox"
                  id="browserNotifications"
                  disabled={isNotificationReadOnly}
                  className="h-4 w-4 text-[#176BB1] rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="browserNotifications" className="ml-3 text-sm text-gray-700">
                  Browser push notifications
                </label>
              </div>
            </div>
          </div>

          {!isNotificationReadOnly && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setIsNotificationReadOnly(true)}
                className="mr-3 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700 flex items-center"
              >
                <Save className="mr-2 h-4 w-4" /> Save Notifications
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  )
}

export default ProfilePage
