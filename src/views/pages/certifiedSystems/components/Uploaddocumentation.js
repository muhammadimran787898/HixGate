import React from 'react'
import { CButton } from '@coreui/react'
import ImageUpload from './imageUploader'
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
          <FileUpload
            fieldname="work"
            doctype="doc_type"
            docname="doc_name"
            label="Click to upload"
            description="PDF, DOCX, DOC or TXT (max. 5 MB)"
            accept=".pdf,.doc,.docx"
            multiple={false}
          />
          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="w-full text-base font-medium text-gray-900 max-md:max-w-full">
              Upload System Architecture Document
            </div>
            <div className="flex flex-col mt-5 w-full max-md:max-w-full">
              <div className="flex flex-col justify-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 border-solid max-md:px-5 max-md:max-w-full">
                <div className="flex flex-col w-full max-md:max-w-full">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/f7c4a2c235a484012f4e1c7be35e15db98016206d2003a9062205c365edcf7f3?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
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
                        <div className="font-medium text-slate-700 max-md:max-w-full">DFD.pdf</div>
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
          <div className="flex flex-col mt-8 w-full max-md:max-w-full">
            <div className="w-full text-base font-medium text-gray-900 max-md:max-w-full">
              Upload System Architecture Document
            </div>
            <div className="flex flex-col mt-5 w-full max-md:max-w-full">
              <div className="flex flex-col justify-center px-6 py-4 w-full bg-white rounded-xl border border-gray-200 border-solid max-md:px-5 max-md:max-w-full">
                <div className="flex flex-col w-full max-md:max-w-full">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/12358fc6f538903b4b4ddd1870e93846cfac8e3a0f41a20ad208fb9a0417d2a6?placeholderIfAbsent=true&apiKey=928433f417bd4f129ec03dab4ed5e9ab"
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
                          SecurityProt.pdf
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
    </div>
  )
}

export default Uploaddocumentation
