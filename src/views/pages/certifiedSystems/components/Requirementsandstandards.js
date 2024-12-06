import React, { useState } from 'react'
import {} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLibraryAdd, cilInfo, cilX, cilCloudDownload } from '@coreui/icons'
import { ClipboardCheck } from 'lucide-react';
import {
  CCardBody,
  CModal,
  CModalBody,
  CModalHeader,
  CAlert,
  CButton,
  CFormCheck,
  CCard,
  CCardHeader,
} from '@coreui/react'

const Requirementsandstandards = ({ setCurrentStep, currentStep }) => {
  const [checked, setchecked] = useState(false)
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const handleCheckboxChange = () => {
    setchecked((pre) => !pre)
  }
  return (
    <>
      <div className="flex flex-col max-w-full m-auto">
        <div className="h-[52px] flex-col justify-start items-start gap-5 inline-flex">
          <div className="self-stretch justify-start items-start gap-4 inline-flex">
            <div className="grow shrink basis-0 self-stretch flex-col justify-center items-start gap-1 inline-flex">
              <div className="self-stretch text-[#0f1728] text-lg font-semibold leading-7">
                Requirements and Standards
              </div>
              <div className="self-stretch text-[#475466] text-sm font-normal  leading-tight">
                Review and Acknowledge the Health Information Exchange (HIE) Requirements
              </div>
            </div>

            <CButton
              className="flex items-center bg-transparent border-gray-400 hover:border-gray-400 rounded"
              onClick={() => {
                window.open('/path-to-template/template.pdf', '_blank')
              }}
            >
              <CIcon icon={cilCloudDownload} size="sm" className="mr-1" />
              Download Template
            </CButton>
          </div>
        </div>
        <div className="flex flex-col mt-8 w-full text-base max-md:max-w-full">
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClipboardCheck className="w-5 h-5 text-[#176BB1]" />
            </div>
            <p className="text-[#176BB1] text-sm leading-relaxed">
              <strong>To ensure your system meets all necessary criteria</strong>, please carefully
              review the specific requirements and standards set by the Health Information Exchange
              (HIE). These include data privacy policies, security protocols, and interoperability
              standards required for certification.
            </p>
          </div>
          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="font-medium text-gray-900 max-md:max-w-full">
              Data Privacy and Protection
            </div>
            <div className="mt-3 leading-6 text-slate-600 max-md:max-w-full">
              Ensuring the confidentiality and protection of health data is a top priority in the
              Health Information Exchange (HIE). Your system must comply with local and
              international privacy regulations, such as HIPAA or GDPR, depending on your region.
              This involves implementing strong policies for data storage, access control, and user
              authentication. By meeting these requirements, your system will ensure the safe
              handling of sensitive health information, preventing unauthorized access or breaches.
            </div>
          </div>
          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="font-medium text-gray-900 max-md:max-w-full">
              Security Protocols and Risk Mitigation
            </div>
            <div className="mt-3 leading-6 text-slate-600 max-md:max-w-full">
              Your system needs to implement robust security protocols to safeguard against
              potential threats. This includes encryption for data at rest and in transit,
              multi-factor authentication (MFA) for user access, and regular vulnerability
              assessments. Systems should also include monitoring tools for detecting suspicious
              activity. These measures are critical for securing the network infrastructure and
              protecting patient data from cyberattacks.
            </div>
          </div>
          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="font-medium text-gray-900 max-md:max-w-full">
              Key Certification Requirements
            </div>
            <div className="mt-3 leading-6 text-slate-600 max-md:max-w-full">
              To successfully achieve certification, your system must meet several critical
              criteria. Below are the essential requirements that must be addressed:
              <br />
              1. Data Encryption – Ensure all sensitive health information is encrypted during
              storage and transmission.
              <br />
              2. Access Control – Implement role-based access control (RBAC) to restrict data access
              based on user roles.
              <br />
              3. Audit Trails – Maintain comprehensive logs of system activities for monitoring and
              compliance reporting.
              <br />
              4. Compliance with Healthcare Standards – Follow industry standards like HL7 and FHIR
              for seamless data exchange.
              <br />
              5. Regular Security Assessments – Perform regular penetration tests and security
              audits to identify and mitigate vulnerabilities.
              <br />
              Meeting these requirements will position your system for certification success,
              ensuring both security and interoperability within the HIE framework.
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center mt-8 w-full max-md:max-w-full">
          <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[486px]" />
          <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[485px]" />
        </div>
      </div>

      {showInfoAlert && (
        <CAlert
          color="danger"
          variant="outline"
          className="d-flex align-items-center mb-2 position-relativ bg-[#fff7fd] "
          onClick={() => setShowInfoAlert(false)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 17q.425 0 .713-.288T13 16v-4q0-.425-.288-.712T12 11t-.712.288T11 12v4q0 .425.288.713T12 17m0-8q.425 0 .713-.288T13 8t-.288-.712T12 7t-.712.288T11 8t.288.713T12 9m0 13q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"
            />
          </svg>
          <div className="fs-6 mx-1 ">Please proceed if you have all requirements listed above</div>
          <CButton
            color="danger"
            variant="ghost"
            size="sm"
            className="position-absolute top-3 end-0 mt-1 me-1"
            onClick={() => setShowInfoAlert(false)}
          >
            <CIcon icon={cilX} />
          </CButton>
        </CAlert>
      )}
      <div className="flex justify-between xl:flex-nowrap flex-wrap">
        <div className="flex flex-wrap items-center mt-4">
          <div className="flex gap-2 items-center my-auto">
            <div className="w-4">
              <CFormCheck
                className="w-4 h-4 bg-white text-[#176BB1] rounded border border-solid min-h-[16px]"
                id="flexCheckDefault"
                checked={checked}
                onClick={handleCheckboxChange}
                style={{
                  backgroundColor: checked ? '#176BB1' : '',
                  border: '1px solid #cfd4dc',
                }}
              />
            </div>
            <div className="text-slate-600 max-md:max-w-full leading-normal">
              I acknowledge that I have reviewed and understand the specified requirements and
              standards for certification.
            </div>
          </div>
        </div>
        <div className="overflow-hidden flex ml-6 self-stretch py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
          <CButton
            color={`w-full`}
            className="px-4 text-white ml-auto"
            onClick={handleProceed}
            disabled={!checked}
            style={{ backgroundColor: checked ? '#176BB1' : '#cfd4dc', border: '0px' }}
          >
            Next
          </CButton>
        </div>
      </div>
    </>
  )
}

export default Requirementsandstandards

{
  /* <div className="overflow-hidden ml-6 self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
          <CButton
            color={`w-full`}
            className="px-4 text-white"
            onClick={handleProceed}
            disabled={!checked}
            style={{ backgroundColor: checked ? '#176BB1' : '#cfd4dc', border: '0px' }}
          >
            Next
          </CButton>
        </div> */
}
