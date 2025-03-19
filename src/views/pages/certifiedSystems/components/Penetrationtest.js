import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import FileUpload from '@src/components/commons/FileUpload'

const Penetrationtest = ({ setCurrentStep, currentStep }) => {
  const [test, settest] = useState()
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  return (
    <>
      <div>
        <div className="flex flex-col max-w-[979px]">
          <div className="flex flex-col w-full max-md:max-w-full">
            <div className="flex gap-4 w-full max-md:max-w-full">
              <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full">
                <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                  Penetration Test
                </div>
                <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                  Identify and Address Vulnerabilities Through Penetration Testing
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-end mt-8  text-base ">
            <div className="flex flex-col items-end w-full font-semibold text-white max-md:max-w-fit">
              <CButton
                color="primary w-auto"
                className="px-4"
                // onClick={handleProceed}
                style={{ backgroundColor: '#176BB1', border: '0px' }}
              >
                Run Test
              </CButton>
            </div>
            <div className="p-4 mt-8 w-full font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
              In this step, you will initiate a penetration test to assess the security of your
              system. The test will help identify any vulnerabilities that could pose risks to data
              integrity and system functionality.
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col max-w-[979px] space-y-2 mt-8 ">
        <div className="flex flex-col w-full max-md:max-w-full">
          <div className="flex gap-4 w-full max-md:max-w-full">
            <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full">
              <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                Results
              </div>
              <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                Review the Findings of the Penetration Test
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-8 w-full max-md:max-w-full">
          <div className="p-4 w-full text-base font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
            Once the vulnerabilities are mitigated, you will be prompted to upload the revised
            security protocols. The system will validate the updated documents upon submission. In
          </div>

          <div className="flex flex-col flex-1 mt-8 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full space-y-2">
            <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
              Summary of Findings
            </div>
            <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
              The penetration test identified minor vulnerabilities that pose a low risk to the
              system's overall security. While these issues are not critical, it is recommended that
              they be addressed to prevent potential exploitation in the future.
            </div>
          </div>

          <div className="flex flex-col flex-1 mt-8 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full space-y-2">
            <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
              Vulnerabilities Detected
            </div>

            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Outdated Software Libraries
              <br />
            </span>
            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Description: Some libraries in the system are outdated, which could expose the system
              to known vulnerabilities in older versions.
              <br />
              Recommendation: Update the affected libraries to the latest versions.
              <br />
            </span>
            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Weak Password Policies
              <br />
            </span>
            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Description: The current password policy allows for short passwords without sufficient
              complexity, increasing the risk of unauthorized access.
              <br />
              Recommendation: Implement a stronger password policy requiring longer passwords with a
              combination of letters, numbers, and special characters.
              <br />
            </span>
            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Missing Security Headers
              <br />
            </span>
            <span className="text-[#475466] text-base font-normal font-inter leading-normal">
              Description: Certain security headers (such as X-Content-Type-Options or
              Strict-Transport-Security) are not present in the system’s HTTP responses.
              <br />
              Recommendation: Configure the system to include appropriate security headers to
              protect against common web vulnerabilities.
            </span>
          </div>

          <div className="flex gap-4 w-full max-md:max-w-full mt-8">
            <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full space-y-1">
              <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                Next Steps
              </div>
              <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                Once you have addressed the vulnerabilities, upload the updated security protocols
                to ensure your system meets the required security standards.
              </div>
            </div>
          </div>

          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="w-full text-base font-medium text-gray-900 max-md:max-w-full">
              Upload System Architecture Document
            </div>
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
        </div>
      </div>
      <div className="flex flex-wrap gap-2 items-center mt-8 w-full max-md:max-w-full">
        <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[486px]" />
      </div>

      <div className="flex justify-end overflow-hidden  self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
        <CButton
          color="primary w-auto"
          className="px-4"
          onClick={handleProceed}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Next
        </CButton>
      </div>
    </>
  )
}

export default Penetrationtest
