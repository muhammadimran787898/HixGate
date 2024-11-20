import React from 'react'
import { CButton } from '@coreui/react'

const Certificate = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }
  return (
    <div>
      <h2 className="text-lg font-semibold leading-7 flex justify-between items-center">
        Receiving Certification and UAT Credentials
        <span className="py-[1px] px-[10px]  text-[12px] bg-[#FFF0FB] border-1 border-[#FFB8EC] rounded-[16px] ">
          Pending{' '}
        </span>
      </h2>

      <p className="text-sm font-normal leading-5 text-left mt-1">
        Wait for Certification and UAT Credentials After DHA Review
      </p>

      <div className="bg-gray-50 rounded-xl p-4 mt-4">
        <p className="text-base font-medium leading-6 text-left ">
          You have completed all required steps, and your application is now under review by the
          DHA.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold leading-7 text-left ">Key Actions</h3>
        <ul className="list-none mt-3 space-y-4">
          <li>
            <div className="text-base font-bold leading-6 t">1. Await Notification:</div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Once the review is complete, you will receive a notification regarding the status of
              your certification and UAT credentials.
            </p>
          </li>
          <li>
            <div className="text-base font-bold leading-6 ">
              2. Navigate to Certification Section:
            </div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              After receiving the notification, go to the “Certification” section to access your
              certification details and UAT credentials.
            </p>
          </li>
          <li>
            <div className="text-base font-bold leading-6 text-gray-700">
              3. Receive Credentials:
            </div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              If the review is successful, the system will grant certification and provide the UAT
              credentials needed for final testing.
            </p>
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold leading-7 text-left ">Next Steps</h3>
        <ul className="list-none mt-3 space-y-4">
          <li>
            <div className="text-base font-bold leading-6 t">1. Monitor Notifications:</div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Keep an eye on your notifications for updates regarding certification and UAT
              credentials.
            </p>
          </li>
          <li>
            <div className="text-base font-bold leading-6 ">2. Prepare for UAT:</div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Once credentials are received, use them to access the UAT environment and perform
              final testing as required.
            </p>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Certificate
