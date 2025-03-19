import React from 'react'
import { CButton } from '@coreui/react'
import FileUpload from '@src/components/commons/FileUpload'

const Uploaddocumentation = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }
  return (
    <div>
      <div className="flex flex-col max-w-[979px]">
        <div className="flex flex-col w-full max-md:max-w-full">
          <div className="flex gap-4 w-full max-md:max-w-full">
            <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full">
              <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                Documentation Upload
              </div>
              <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                Upload System Architecture, Data Flow Diagrams, and Security Protocols for
                Validation
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col mt-8 w-full max-md:max-w-full">
          <div className="p-4 w-full text-base font-medium leading-6 bg-gray-50 rounded-lg text-slate-700 max-md:max-w-full">
            In this step, you will be required to upload key documentation that outlines the
            structure and security of your system. The following documents are needed to proceed:
            <br />
            System Architecture – A detailed overview of your system’s design and components.
            <br />
            Data Flow Diagrams – Diagrams showing how data moves through your system.
            <br />
            Security Protocols – Documentation of the security measures implemented to protect
            sensitive information.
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
        <div className="flex flex-wrap gap-2 items-center mt-8 w-full max-md:max-w-full">
          <div className="flex flex-1 shrink self-stretch my-auto h-px bg-gray-200 basis-0 min-w-[240px] w-[486px]" />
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
    </div>
  )
}

export default Uploaddocumentation
