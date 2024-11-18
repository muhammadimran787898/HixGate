import React from 'react'
import { CButton } from '@coreui/react'

const Penetrationtest = ({ setCurrentStep, currentStep }) => {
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
                Next
              </CButton>
            </div>
            <div className="p-4 mt-8 w-full font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
              In this step, you will initiate a penetration test to assess the security of your
              system. The test will help identify any vulnerabilities that could pose risks to data
              integrity and system functionality.
            </div>
          </div>
        </div>

        {/* <CButton
        color="primary w-full mt-4"
        className="px-4 py-2"
        onClick={handleProceed}
        style={{ backgroundColor: '#176BB1', border: '0px' }}
      >
        Proceed
      </CButton> */}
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
            <div className="flex flex-col mt-5 w-full max-md:max-w-full">
              <div className="flex flex-col justify-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 border-solid max-md:px-5 max-md:max-w-full">
                <div className="flex flex-col w-full max-md:max-w-full">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/2dc47b78d4fb9d6ea5581938e5f843aaa56ac38db3c63accf18d89b96c2677e1?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
                    className="object-contain self-center w-10 shadow-sm aspect-square"
                  />
                  <div className="flex flex-col mt-3 w-full max-md:max-w-full">
                    <div className="flex flex-wrap gap-1 justify-center items-start w-full text-sm leading-none max-md:max-w-full">
                      <div className="overflow-hidden gap-2 self-stretch font-semibold text-sky-600">
                        Click to upload
                      </div>
                      <div className="text-slate-600">or drag and drop</div>
                    </div>
                    <div className="mt-1 text-xs text-center text-slate-600 max-md:max-w-full">
                      SVG, PNG, JPG or GIF (max. 800x400px)
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col mt-4 w-full max-md:max-w-full">
                <div className="flex relative gap-1 items-start p-4 w-full bg-white rounded-xl border border-gray-200 border-solid max-md:max-w-full">
                  <div className="flex z-0 flex-wrap flex-1 shrink gap-3 items-start basis-0 min-w-[240px] max-md:max-w-full">
                    <img
                      loading="lazy"
                      src="https://cdn.builder.io/api/v1/image/assets/TEMP/7de25e681144f4a3065f0ea1a344db462e494797e679412a0a70ad137612df48?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
                      className="object-contain shrink-0 w-10 aspect-square"
                    />
                    <div className="flex flex-col flex-1 shrink basis-0 min-w-[240px] max-md:max-w-full">
                      <div className="flex flex-col w-full text-sm leading-none max-md:max-w-full">
                        <div className="font-medium text-slate-700 max-md:max-w-full">
                          System Architecture.pdf
                        </div>
                        <div className="text-slate-600 max-md:max-w-full">200 KB</div>
                      </div>
                      <div className="flex flex-wrap gap-3 items-center mt-1 w-full max-md:max-w-full">
                        <div className="flex flex-col flex-1 shrink self-stretch my-auto rounded-lg basis-0 min-w-[240px] max-md:max-w-full">
                          <div className="flex flex-col bg-gray-200 rounded max-md:max-w-full">
                            <div className="flex shrink-0 h-2 bg-sky-600 rounded max-md:max-w-full" />
                          </div>
                        </div>
                        <div className="self-stretch my-auto text-sm font-medium leading-none text-slate-700">
                          100%
                        </div>
                      </div>
                    </div>
                  </div>
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/276657ec6483dd13b5b823d72be4fb41b7f07fb5a8a030bff03019ec4f681795?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
                    className="object-contain absolute top-4 right-4 z-0 shrink-0 w-4 h-4 rounded-lg aspect-square"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center mt-8 w-full max-md:max-w-full">
          <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[486px]" />
          <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[485px]" />
        </div>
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
