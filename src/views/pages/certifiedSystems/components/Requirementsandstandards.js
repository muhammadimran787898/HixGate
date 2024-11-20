import React, { useState } from 'react'
import { CButton, CFormCheck } from '@coreui/react'

const Requirementsandstandards = ({ setCurrentStep, currentStep }) => {
  const [checked, setchecked] = useState(false)
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const handleCheckboxChange = () => {
    setchecked((pre) => !pre)
  }
  return (
    <>
      <div className="flex flex-col max-w-[979px]">
        <div className="flex flex-col w-full max-md:max-w-full">
          <div className="flex gap-4 w-full max-md:max-w-full">
            <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full">
              <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                Requirements and Standards
              </div>
              <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                Review and Acknowledge the Health Information Exchange (HIE) Requirements
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-8 w-full text-base max-md:max-w-full">
          <div className="p-4 w-full font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
            To ensure your system meets all necessary criteria, please carefully review the specific
            requirements and standards set by the Health Information Exchange (HIE). These include
            data privacy policies, security protocols, and interoperability standards required for
            certification.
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
      <div className="flex flex-wrap  items-center">
        <div className="flex flex-wrap gap-2 items-start self-stretch my-auto min-w-[240px] w-[758px] max-md:max-w-full">
          <div className="flex justify-center items-center pt-0.5  w-4">
            <input
              type="checkbox"
              className="flex self-stretch w-6 h-6  accent-[#176BB1]  rounded border  border-solid min-h-[16px]"
              checked={checked}
              onClick={handleCheckboxChange}
              id="flexCheckDefault"
            />
          </div>
          <div className="flex flex-col flex-1 shrink text-sm leading-none basis-0 min-w-[240px] max-md:max-w-full">
            <div className="font-medium text-slate-700 max-md:max-w-full">
              Acknowledgment of Requirements
            </div>
            <div className="text-slate-600 max-md:max-w-full">
              I acknowledge that I have reviewed and understand the specified requirements and
              standards for certification.
            </div>
          </div>
        </div>
        <div className="overflow-hidden  self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
          <CButton
            color="primary"
            className="px-4 "
            onClick={handleProceed}
            disabled={!checked}
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            Next
          </CButton>
        </div>
      </div>
    </>
  )
}

export default Requirementsandstandards
