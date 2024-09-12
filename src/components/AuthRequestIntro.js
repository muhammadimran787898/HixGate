import React from 'react'
import { CCard, CCardBody, CButton } from '@coreui/react'

import 'tailwindcss/tailwind.css'

const AuthRequestIntro = ({ currentStep, setCurrentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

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
        <h2 className="text-2xl font-bold mb-4 text-center">Onboard a UAT Facility</h2>

        <p className="mb-4">
          These credentials will give you access to a sandboxed environment where you can safely
          test and validate our applications across <strong>one</strong> organization.
        </p>

        <p className="mb-4">
          You can request UAT credentials by sending an email to{' '}
          <a href="mailto:support@tiberbu.com" className="text-blue-600 hover:underline">
            support@tiberbu.com
          </a>
          .
        </p>

        {/* <div className="text-center">
          <CButton
            color="primary"
            className="w-full mt-4 px-4 py-2"
            style={{ backgroundColor: '#176BB1', border: '0px' }}
            disabled
          >
            Coming Soon
          </CButton>
        </div> */}
      </CCardBody>
    </CCard>
  )
}

export default AuthRequestIntro
