import React, { useState, useEffect } from 'react'
import {
  CForm,
  CFormLabel,
  CFormInput,
  CAlert,
  CButton,
  CCard,
  CCardHeader,
  CCardBody,
  CCardFooter,
} from '@coreui/react'
import { useForm } from 'react-hook-form'
import { cilPencil } from '@coreui/icons'
import _nav from '../../../_nav'
import CIcon from '@coreui/icons-react'

import { useFetchCurrentUserDetails } from '@src/hooks/useApiHooks'
import { authAtoms } from '@src/state/atoms/authAtoms'
import { useAtom } from 'jotai'

const ProfilePage = () => {
  const { currentUserEmailAtom } = authAtoms
  const [currentUserEmail] = useAtom(currentUserEmailAtom)
  const { userDetails } = useFetchCurrentUserDetails(currentUserEmail)

  const [isReadOnly, setIsReadOnly] = useState(true)
  const [userData, setUserData] = useState({})
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    const fetchData = async () => {
      // const response = await fetch('/api/user/profile')
      // const data = await response.json()
      if (!userDetails) {
        return
      }

      const data = {
        first_name: userDetails?.first_name,
        middle_name: userDetails?.middle_name,
        last_name: userDetails?.last_name,
        email: userDetails?.username,
        mobile_no: '',
        gender: userDetails?.gender,
        creation: '2024-07-23 15:12:06.470435',
      }
      setUserData(userDetails)

      setValue('name', data.name)
      setValue('creation', data.creation)
      setValue('email', data.email)
      setValue('first_name', data.first_name)
      setValue('middle_name', data.middle_name)
      setValue('last_name', data.last_name)
      setValue('username', data.username)
      setValue('mobile_no', data.mobile_no)
      setValue('gender', data.gender)
    }

    fetchData()
  }, [userDetails])

  const toggleEdit = () => {
    setIsReadOnly(!isReadOnly)
  }

  const onSubmit = (data) => {
    // Handle form submission
    // console.log(data)
  }

  return (
    <CCard className="max-w-4xl mx-auto my-5 p-5  rounded-lg">
      <CCardHeader className="text-left bg-gray-100 mb-4 flex justify-between align-middle">
        <div className="mb-4 bg-white w-1/4 p-5 rounded-full">
          <img
            src="profile-pic-placeholder.png"
            alt="Profile"
            className="rounded-full text-center w-20"
          />
          <CButton color="secondary" className="mt-2">
            Change Picture
          </CButton>
        </div>
        <div className="m-4">
          <CButton
            onClick={() => setIsReadOnly(false)}
            type="submit"
            color="primary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            Edit
            <CIcon customClassName="sidebar-brand-full" icon={cilPencil} height={25} />
          </CButton>
        </div>
      </CCardHeader>
      <CCardBody>
        <CForm onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <CFormLabel>First Name</CFormLabel>
              <CFormInput {...register('first_name')} readOnly={isReadOnly} />
            </div>

            <div>
              <CFormLabel>Last Name</CFormLabel>
              <CFormInput {...register('last_name')} readOnly={isReadOnly} />
            </div>

            <div>
              <CFormLabel>Your Email</CFormLabel>
              <CFormInput
                {...register('email', { required: 'Email is required' })}
                readOnly={isReadOnly}
              />
              {errors.email && <p className="text-red-500 text-sm">Email is incorrect</p>}
            </div>
            <div>
              <CFormLabel>Gender</CFormLabel>
              <CFormInput {...register('gender')} readOnly={isReadOnly} />
            </div>
            <div>
              <CFormLabel>Password</CFormLabel>
              <CFormInput
                type="password"
                {...register('password', { required: !isReadOnly })}
                readOnly={isReadOnly}
              />
            </div>
            <div>
              <CFormLabel>Creation Date</CFormLabel>
              <CFormInput
                type="date"
                {...register('Creation Date', { required: !isReadOnly })}
                readOnly={isReadOnly}
              />
            </div>
            <div className="col-span-2">
              <CFormLabel>Organizations</CFormLabel>
              <textarea
                className="w-full p-3 border rounded-lg"
                {...register('organizations')}
                readOnly={isReadOnly}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center">
              <input type="checkbox" className="mr-2" {...register('emailNotifications')} />
              <CFormLabel>Email Notifications</CFormLabel>
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="mr-2" {...register('systemNotifications')} />
              <CFormLabel>System Notifications</CFormLabel>
            </div>
          </div>
          <div className="text-center">
            <CButton type="button" color="primary" className="w-full" onClick={toggleEdit}>
              Save
            </CButton>
          </div>
        </CForm>
      </CCardBody>
    </CCard>
  )
}

export default ProfilePage
