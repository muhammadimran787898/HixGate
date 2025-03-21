import React, { useState, useEffect } from 'react'
import { CCard, CCardBody } from '@coreui/react'
import { FileText, Settings, CheckCircle } from 'lucide-react'

const ProcessOverview = () => {
  const steps = [
    { icon: <FileText size={24} />, text: 'Onboard a Facility', current: true },
    { icon: <Settings size={24} />, text: 'Configure your platform', current: false },
    { icon: <CheckCircle size={24} />, text: 'Request Production Credentials', current: false },
    { icon: <CheckCircle size={24} />, text: 'Integrate your HMIS to HIE', current: false },
  ]

  return (
    <CCard className="border-0 shadow-md mb-6">
      <CCardBody className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center mb-4 md:mb-0">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full mr-3 ${
                  step.current ? 'bg-[#176BB1] text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step.icon}
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-medium ${step.current ? 'text-[#176BB1]' : 'text-gray-600'}`}
                >
                  Step {index + 1}
                </span>
                <span className={`text-sm ${step.current ? 'text-[#176BB1]' : 'text-gray-500'}`}>
                  {step.text}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block w-12 h-1 mx-4 bg-gray-200">
                  <div
                    className={`h-full ${index === 0 ? 'bg-[#176BB1]' : 'bg-gray-200'}`}
                    style={{ width: '100%' }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CCardBody>
    </CCard>
  )
}

export default ProcessOverview
