import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CButton, CCard, CCardBody, CCardHeader, CAlert } from '@coreui/react'
import unDrawRestricted from './assets/undraw/undraw_secure_login_pdn4.svg'
import { getCookie } from './components/Cookies'
const Protected = ({ children }) => {
  const navigate = useNavigate()
  const sessionID = getCookie('sid')
  const userId = getCookie('user_id')
  const loggedInUserEmail = getCookie('loggedInUserEmail')

  console.log(loggedInUserEmail)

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
    <CCard className="text-center w-3/4 m-auto h-screen mt-4">
      <CCardHeader>
        <h3>Restricted Content</h3>
      </CCardHeader>
      <CCardBody>
        <div>
          <img
            src={unDrawRestricted}
            alt="No data illustration"
            className=" mx-auto w-full max-h-40"
          />
        </div>
        <CAlert color="danger" className="my-3">
          Sorry, you are not authorized to access this page, please login to gain access.
        </CAlert>
        <CButton color="primary" className="w-1/4" onClick={routeToLogin}>
          Back To Login
        </CButton>
      </CCardBody>
    </CCard>
  )
}

export default Protected
