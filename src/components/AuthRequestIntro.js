import React, { useState, useEffect } from 'react'
import { CCard, CCardBody, CButton } from '@coreui/react'
import { globalUserBoardingPassesAtom } from './atoms/Atoms'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'

import 'tailwindcss/tailwind.css'

const AuthRequestIntro = ({ currentStep, setCurrentStep }) => {
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [hasUATPass, setHasUATPass] = useState(false)

  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const navigate = useNavigate()

  const handleViewCredentials = () => {
    navigate('/boarding-pass')
  }

  // console.log(userBoardingPasses)

  const checkForUATPass = (userBoardingPasses) => {
    if (!Array.isArray(userBoardingPasses)) return
    const hasUAT = userBoardingPasses.some((pass) => pass.authorization_type === 'U')
    if (hasUAT) {
      setHasUATPass(true)
    } else {
      setHasUATPass(false)
    }
  }

  useEffect(() => {
    checkForUATPass(userBoardingPasses)
  }, [userBoardingPasses])

  return (
    // <CCard>
    //   <CCardBody className="bg-blue-100 text-center">
    //     <h2 className="text-2xl font-bold mb-4 text-center">Onboard a UAT Facility</h2>

    //     <p className="mb-4">
    //       This process will create an organization. The credentials provided will be used for your{' '}
    //       <strong>UAT</strong> needs across all applications within <strong>one</strong>{' '}
    //       organization.
    //     </p>

    //     <p className="mb-4">
    //       These credentials will give you access to a sandboxed environment where you can safely
    //       test and validate our applications.
    //     </p>

    //     <div className="text-center">
    //       <CButton
    //         color="primary w-full mt-4"
    //         className="px-4 py-2"
    //         onClick={handleProceed}
    //         style={{ backgroundColor: '#176BB1', border: '0px' }}
    //       >
    //         Proceed
    //       </CButton>
    //     </div>
    //   </CCardBody>
    // </CCard>

    <CCard>
      <CCardBody className="bg-blue-100 text-center p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">
          {hasUATPass ? 'UAT Facility Credentials' : 'Onboard a UAT Facility'}
        </h2>

        <p className="mb-4">
          {hasUATPass
            ? 'You already have pass credentials for a UAT facility. These credentials give you access to a sandboxed environment where you can safely test and validate our applications across '
            : 'These credentials will give you access to a sandboxed environment where you can safely test and validate our applications across '}
          <strong>one</strong> organization.
        </p>

        {hasUATPass ? (
          <>
            {/* <p className="mb-4">Click the button below to view your existing UAT credentials.</p> */}
            <div className="text-center">
              <CButton
                color="primary"
                className="w-1/3 m-auto mt-1 px-4 py-2"
                style={{ backgroundColor: '#176BB1', border: '0px' }}
                onClick={handleViewCredentials}
              >
                View UAT Credentials
              </CButton>
            </div>
          </>
        ) : (
          <p className="mb-4">
            You can request UAT credentials by sending an email to{' '}
            <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
              support@tiberbu.com
            </a>
            .
          </p>
        )}

        <p className="mt-4 text-sm text-gray-600">
          If you need assistance, please contact{' '}
          <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
            support@tiberbu.com
          </a>
          .
        </p>
      </CCardBody>
    </CCard>
  )
}

export default AuthRequestIntro
