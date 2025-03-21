import React, { useState } from 'react'
import { CButton, CCard, CCardBody, CListGroup, CListGroupItem } from '@coreui/react'
import FileUpload from '@src/components/commons/FileUpload'

const Gapsandprovidingaworkplan = ({ setCurrentStep, currentStep }) => {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  return (
    <div>
      <h2 className="text-lg font-semibold leading-7 text-left">Gap Analysis</h2>

      <p className="text-sm font-normal leading-5 text-left mt-1">
        Identify Gaps and Develop a Work Plan to Address Them
      </p>

      <div className="bg-gray-50 rounded-xl p-4 mt-4">
        <p className="text-base font-medium leading-6 text-left ">
          In this step, you will conduct a thorough gap analysis to compare your system’s current
          capabilities with the Health Information Exchange (HIE) requirements. This analysis will
          help identify any discrepancies or areas where your system does not fully meet the
          required standards.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold leading-7 text-left ">Key Actions</h3>
        <ul className="list-none mt-3 space-y-4">
          <li>
            <div className="text-base font-bold leading-6 t">1. Conduct Gap Analysis:</div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Review the results from the penetration test and compare them against the HIE
              requirements. Identify any gaps between your system’s current state and the required
              standards.
            </p>
          </li>
          <li>
            <div className="text-base font-bold leading-6 ">2. Document Findings:</div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Clearly outline the identified gaps and how they affect system compliance. This
              documentation will form the basis for your work plan.
            </p>
          </li>
          <li>
            <div className="text-base font-bold leading-6 text-gray-700">
              3. Develop a Work Plan:
            </div>
            <p className="text-base font-normal leading-6  mt-2 ml-5">
              Create a detailed work plan that addresses each identified gap. Include specific
              actions, timelines, and resources required to close these gaps.
            </p>
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <h4 className="text-lg font-normal leading-7 text-left text-gray-900 mb-3">Next Steps</h4>
        <p className="text-sm font-normal leading-5 text-left mt-1">
          Once your work plan is developed, upload it to the system for review.
        </p>
      </div>

      <div className="mt-8">
        <h4 className="text-lg font-normal leading-7 text-left text-gray-900 mb-3">
          Upload Work Plan
        </h4>
        <FileUpload
          fieldname="work"
          doctype="doc_type"
          docname="doc_name"
          label="Click to upload"
          description="PDF, DOCX, DOC or TXT (max. 5 MB)"
          accept=".pdf,.doc,.docx"
          multiple={false}
        />
      </div>

      <div className="flex justify-end mt-8">
        <CButton
          color="primary"
          className="px-4 py-2"
          onClick={handleProceed}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Proceed
        </CButton>
      </div>
    </div>
  )
}

export default Gapsandprovidingaworkplan
