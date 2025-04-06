// Protected.jsx
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CButton, CCard, CCardBody, CCardHeader, CAlert } from '@coreui/react'
import unDrawRestricted from './assets/undraw/undraw_secure_login_pdn4.svg'
import { eraseCookie, getCookie } from '@src/utils/CookieUtils'

// const Protected = ({ children }) => {
//   const navigate = useNavigate()
//   const [isAuthenticated, setIsAuthenticated] = useState(true)

//   useEffect(() => {
//     const checkAuth = () => {
//       const sessionID = getCookie('sid')
//       const userId = getCookie('user_id')
//       const loggedInUserEmail = getCookie('loggedInUserEmail')

//       if (
//         (sessionID && sessionID === 'Guest') ||
//         !userId ||
//         userId === 'Guest' ||
//         !loggedInUserEmail
//       ) {

//         // Clear all auth-related cookies
//         console.log("clearing");

//         eraseCookie('loggedInUserEmail')
//         eraseCookie('loggedInUsername')
//         setIsAuthenticated(false)
//       }
//     }

//     checkAuth()
//   }, []) // Empty dependency array means this runs once on mount

//   if (!isAuthenticated) {
//     return <Unauthorized navigate={navigate} />
//   }

//   return <>{children}</>
// }

const Protected = ({ children }) => {
  const navigate = useNavigate()

  const sessionID = getCookie('sid')
  const userId = getCookie('user_id')
  const loggedInUserEmail = getCookie('loggedInUserEmail')

  if (
    (sessionID && sessionID === 'Guest') ||
    (userId && userId === 'Guest') ||
    !loggedInUserEmail
  ) {
    return <Unauthorized navigate={navigate} />
  }

  return <>{children}</>
}

const Unauthorized = ({ navigate }) => {
  const routeToLogin = () => {
    navigate('/login')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <CCard className="w-full max-w-xl shadow-lg border-0 overflow-hidden">
        <div className="bg-[#176BB1] p-4 text-white">
          <h2 className="text-xl font-bold text-center">Session Expired</h2>
        </div>

        <CCardBody className="flex flex-col items-center p-8 gap-6">
          <div className="mb-2 w-full max-w-xs">
            <img src={unDrawRestricted} alt="Access restricted" className="w-full h-auto" />
          </div>

          <CAlert
            color="danger"
            className="w-full text-center border-0 bg-red-50 text-orange-700 py-3 px-4 rounded-lg"
          >
            Your session has expired. Please log in again to continue.
          </CAlert>

          <CButton
            color="primary"
            className="w-full py-3 font-medium tracking-wide bg-[#176BB1] hover:bg-[#145a94] border-0 shadow-md"
            onClick={routeToLogin}
          >
            Return to Login
          </CButton>

          <p className="text-sm text-gray-500 text-center">
            Having trouble? Contact the{' '}
            <a href="/afyalink-support" className="text-[#176BB1] hover:underline">
              support
            </a>{' '}
            team for assistance.
          </p>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default Protected
