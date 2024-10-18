import React from 'react'
import unDrawRedirect from '../assets/undraw/undraw_road_sign_re_3kc3.svg'
import { CCard, CCardBody, CCardFooter, CCardHeader, CAlert, CButton } from '@coreui/react'
import { Link, useNavigate } from 'react-router-dom'

const RedirectToAfyangu = () => {
  const navigate = useNavigate()

  const afyanguRedirect = () => {
    window.location.href = 'https://afyayangu.go.ke/#/registration'
  }

  const loginRedirect = () => {
    navigate('/login')
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-3">
      <CCard className="w-full max-w-xl shadow-lg rounded-lg" color="light">
        <CCardHeader>
          <h3 className="text-gray-600">Account Not Found</h3>
        </CCardHeader>
        <CCardBody>
          <div>
            <img
              src={unDrawRedirect}
              alt="No data illustration"
              className="mx-auto w-full max-h-40"
            />
          </div>
          <CAlert color="info" className="mt-4">
            Please proceed to the Afyangu portal to create your account. <br />
            <br />
            You can register online at{' '}
            <Link
              href="https://afyayangu.go.ke/#/registration"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://afyayangu.go.ke/#/registration
            </Link>{' '}
            or through our USSD service by dialing <strong>*147#</strong>.
          </CAlert>
          <CCardFooter className="text-center mt-4">
            <p className="text-gray-600">
              Already have an account?{' '}
              <span className="text-blue-600 cursor-pointer">
<<<<<<< HEAD
                <Link href="/login">Sign In</Link>
=======
                <Link to="/login" className="mx-2 text-base">
                  Sign In
                </Link>
>>>>>>> 893b5a1 (optimization & enhanced)
              </span>
            </p>
          </CCardFooter>
        </CCardBody>
      </CCard>
    </div>
  )
}

export default RedirectToAfyangu
