/* eslint-disable react/prop-types */
import React, { Children, useEffect, useState } from 'react'
import { createContext, useContext } from 'react'
import { useAtom, atom } from 'jotai'
import { currentUserDetailsAtom } from './Atoms'
import { getCookie } from './Cookies'
import { useFrappeAuth } from 'frappe-react-sdk'

const UserContext = createContext()

const UserProvider = ({ children }) => {
  const { currentUser } = useFrappeAuth()
  const [currentUserDetails, setCurrentUserDetails] = useAtom(currentUserDetailsAtom)

  useEffect(() => {
    const updateUserDetails = () => {
      setCurrentUserDetails({
        full_name: atom(decodeURIComponent(getCookie('full_name')) || ''),
        user_id: getCookie('user_id') || '',
        user_image: getCookie('user_image') || '',
      })
    }

    updateUserDetails()
  }, [currentUser])

  return <UserContext.Provider value={currentUserDetails}>{children}</UserContext.Provider>
}

export default UserProvider

export const useCurrentUser = () => {
  return useContext(UserContext)
}
