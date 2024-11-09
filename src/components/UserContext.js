// /* eslint-disable react/prop-types */
// import React, { useEffect } from 'react'
// import { createContext, useContext } from 'react'
// import { useAtom, atom } from 'jotai'
// import { currentUserDetailsAtom } from './atoms/Atoms'
// import { getCookie } from './Cookies'
// import { useFrappeAuth } from 'frappe-react-sdk'

// const UserContext = createContext()

// const UserProvider = ({ children }) => {
//   const { currentUser } = useFrappeAuth()
//   const [currentUserDetails, setCurrentUserDetails] = useAtom(currentUserDetailsAtom)

//   useEffect(() => {
//     const updateUserDetails = () => {
//       setCurrentUserDetails({
//         full_name: atom(decodeURIComponent(getCookie('full_name'))) || '',
//         user_id: getCookie('user_id') || '',
//         user_image: getCookie('user_image') || '',
//       })
//     }

//     updateUserDetails()
//   }, [currentUser])

//   return <UserContext.Provider value={currentUserDetails}>{children}</UserContext.Provider>
// }

// export default UserProvider

// export const useCurrentUser = () => {
//   return useContext(UserContext)
// }

/* eslint-disable react/prop-types */ /* eslint-disable react/prop-types */
import React, { useEffect } from 'react'
import { createContext, useContext } from 'react'
import { useAtom, atom } from 'jotai'
import { userDetailsAtoms } from '@src/state/atoms/index'

import { getCookie } from '@src/utils/CookieUtils'
import { useFrappeAuth } from 'frappe-react-sdk'

const UserContext = createContext()

const UserProvider = ({ children }) => {
  const { currentUser } = useFrappeAuth()

  const { currentUserDetailsAtom } = userDetailsAtoms
  const [currentUserDetails, setCurrentUserDetails] = useAtom(currentUserDetailsAtom)

  useEffect(() => {
    const updateUserDetails = () => {
      const getValidFullName = () => {
        const fullNameCookie = getCookie('full_name')
        // console.log(fullNameCookie)
        if (!fullNameCookie) return ''

        const fullNames = fullNameCookie.split(',').map((name) => decodeURIComponent(name.trim()))
        const nonGuestName = fullNames.find((name) => name.toLowerCase() !== 'guest')
        return nonGuestName || fullNames[0] || ''
      }

      const fullName = getValidFullName()
      // console.log('Full Name:', fullName)

      setCurrentUserDetails({
        full_name: atom(fullName),
        user_id: getCookie('user_id') || '',
        user_image: getCookie('user_image') || '',
      })
    }

    updateUserDetails()
  }, [currentUser, setCurrentUserDetails])

  return <UserContext.Provider value={currentUserDetails}>{children}</UserContext.Provider>
}

export default UserProvider

export const useCurrentUser = () => {
  return useContext(UserContext)
}
