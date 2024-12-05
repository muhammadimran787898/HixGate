import React from 'react'
import { CButton } from '@coreui/react'
import ImageUpload from './imageUploader'
import FileUpload from '@src/components/commons/FileUpload'
import { Link } from 'react-router-dom'
import DocumentStatusTable from './documentTable'
const DocumentsUpload = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }
  return (
    <div>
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
        <div className="flex flex-col mt-8 space-y-8  w-full max-md:max-w-full">
          <div className="p-4 w-full text-base font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
            Required Documents
            <br />
            1:System Architecture
            <br />
            2:Data Flow Diagrams
            <br />
            3:Security Protocols
          </div>

          <div className="flex justify-end justify-self-center sm:justify-self-end">
            <Link to="/certification-system">
              <button className="h-10 px-4 py-2.5 bg-[#0270bd] rounded-lg shadow border border-[#cfd4dc] flex justify-center items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" />
                </svg>

                <div className="text-white text-sm font-semibold leading-tight">
                  Certify New System
                </div>
              </button>
            </Link>
          </div>

          <DocumentStatusTable />

          <div className="flex justify-between overflow-hidden  self-stretch  py-2.5 my-auto text-base font-semibold text-white whitespace-nowrap">
            <CButton
              color="primary w-auto"
              className="px-4"
              onClick={() => setCurrentStep(currentStep - 1)}
              style={{ backgroundColor: '#176BB1', border: '0px' }}
            >
              Back
            </CButton>
            <CButton
              color="primary w-auto"
              className="px-4"
              onClick={handleProceed}
              style={{ backgroundColor: '#176BB1', border: '0px' }}
            >
              Finish
            </CButton>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DocumentsUpload
