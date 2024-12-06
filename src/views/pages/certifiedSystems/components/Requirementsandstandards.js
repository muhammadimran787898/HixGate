import React, { useState } from 'react'
import {} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLibraryAdd, cilInfo, cilX } from '@coreui/icons'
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
      <div className="flex flex-col max-w-[979px]">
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
            <div className="h-11 px-4 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-center items-center gap-3 inline-flex">
              <div className="flex gap-2 w-full relative py-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M11.5 13.342v-7.28q-1.88.08-3.19 1.635T7 11h-.5q-1.45 0-2.475 1.025T3 14.5t1.025 2.475T6.5 18h12q1.05 0 1.775-.725T21 15.5t-.725-1.775T18.5 13H17v-2q0-1.239-.55-2.276T15 7V5.81q1.408.779 2.204 2.174T18 11v1h.616q1.436.046 2.41 1.055T22 15.5q0 1.471-1.014 2.486Q19.97 19 18.5 19h-12q-1.871 0-3.185-1.306Q2 16.39 2 14.517q0-1.719 1.175-3.051t2.921-1.431q.252-1.858 1.865-3.416T11.5 5.062q.402 0 .701.299t.299.7v7.281l1.708-1.701q.14-.141.341-.15t.367.155q.159.16.159.354t-.16.354l-2.35 2.35q-.242.242-.565.242t-.565-.242l-2.35-2.35q-.14-.14-.153-.341t.153-.367q.16-.16.35-.162q.192-.003.357.156zm.5-1.811"
                  />
                </svg>
                <div className="text-[#344053] text-base font-semibold  leading-normal">
                  Download Template
                </div>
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
      <div className="flex flex-wrap  items-center">
        <div className="flex flex-wrap gap-2 items-start self-stretch my-auto min-w-[240px] w-[758px] max-md:max-w-full">
          <div className="flex justify-center items-center pt-0.5 w-4">
            <CFormCheck
              className="flex self-stretch my-auto w-4 h-4 bg-white text-[#176BB1] rounded border  border-solid min-h-[16px]"
              id="flexCheckDefault"
              checked={checked}
              onClick={handleCheckboxChange}
              style={{ backgroundColor: checked ? '#176BB1' : '', border: '1px solid #cfd4dc' }}
            />
          </div>
          <div className="flex flex-col flex-1 space-y-1 shrink text-sm leading-none basis-0 min-w-[240px] max-md:max-w-full">
            <div className="font-medium text-slate-700 max-md:max-w-full">
              Acknowledgment of Requirements
            </div>
            <div className="text-slate-600 max-md:max-w-full">
              I acknowledge that I have reviewed and understand the specified requirements and
              standards for certification.
            </div>
          </div>
        </div>
        <div className="overflow-hidden ml-6 self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
          <CButton
            color={`w-full`}
            className="px-4 text-white"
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
