import React, { useState } from 'react'
import { cilInfo, cilX } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CAlert, CButton } from '@coreui/react'
import { Link } from 'react-router-dom'
import Pendignbutton from './components/pendignbutton'

const DetailPage = () => {
  const [showInfoAlert, setShowInfoAlert] = useState(true)
  return (
    <>
      <div className="">
        {showInfoAlert && (
          <>
            <CAlert
              color="info"
              variant="outline"
              className="d-flex align-items-center mb-2 position-relative bg-blue-200 "
              onClick={() => setShowInfoAlert(false)}
            >
              <CIcon icon={cilInfo} className="flex-shrink-0 me-3" width={24} height={24} />
              <div className="fs-6">
                Certificates that have been approved are locked for editing. All information and
                uploaded documents are read-only.
              </div>
              <CButton
                color="info"
                variant="ghost"
                size="sm"
                className="position-absolute top-0 end-0 mt-1 me-1"
                onClick={() => setShowInfoAlert(false)}
              >
                <CIcon icon={cilX} />
              </CButton>
            </CAlert>
          </>
        )}

        <div className="my-10">
          <Pendignbutton className="" />

          <div className="flex justify-between ">
            <div className="flex-col justify-start items-start gap-5 inline-flex">
              <div className="justify-start items-start gap-4 inline-flex">
                <div className="grow shrink basis-0 self-stretch flex-col justify-center items-start gap-1 inline-flex">
                  <div className="self-stretch text-[#0f1728] text-lg font-semibold leading-7">
                    Lab Management System
                  </div>
                  <div className="self-stretch text-[#475466] text-sm font-normal font-['Inter'] leading-tight">
                    Comprehensive information and documentation for the selected certification.
                  </div>
                </div>
              </div>
            </div>
            <div className="justify-self-center sm:justify-self-end">
              <Link to="/">
                <button className="h-10 px-4 py-2.5 bg-[#0270bd] rounded-lg shadow border border-[#cfd4dc] flex justify-center items-center gap-2">
                  <div className="text-white text-sm font-semibold leading-tight">
                    View Certificate
                  </div>
                </button>
              </Link>
            </div>
          </div>
          <div className="h-[770px] flex-col justify-start items-start gap-5 inline-flex mt-10 ">
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  System Source
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-3 inline-flex">
                <div className="self-stretch justify-start items-center gap-3 inline-flex">
                  <div className="w-60 flex-col justify-start items-start gap-2 inline-flex">
                    <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                      <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                          <div className="text-[#0f1728] text-base font-normal font-['Inter'] leading-normal">
                            Purchased
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  System Source
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-3 inline-flex">
                <div className="self-stretch justify-start items-center gap-3 inline-flex">
                  <div className="w-60 flex-col justify-start items-start gap-2 inline-flex">
                    <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                      <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                          <div className="text-[#0f1728] text-base font-normal font-['Inter'] leading-normal">
                            Purchased
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  {' '}
                  Vendor name
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-1.5 inline-flex">
                <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                  <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                    <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                      <div className="grow shrink basis-0 text-[#0f1728] text-base font-normal font-['Inter'] leading-normal">
                        HealthIER
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  Vendor Contact Information
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-1.5 inline-flex">
                <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                  <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                    <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                      <div className="w-5 h-5 relative" />
                      <div className="grow shrink basis-0 text-[#0f1728] text-base font-normal font-['Inter'] leading-normal">
                        +254712347493
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  Vendor Site
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-1.5 inline-flex">
                <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                  <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                    <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                      <div className="w-5 h-5 relative" />
                      <div className="grow shrink basis-0 text-[#016aa2] text-base font-normal font-['Inter'] leading-normal">
                        www.Healthier.com
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  Current Version Number
                </div>
              </div>
              <div className="w-[512px] flex-col justify-start items-start gap-1.5 inline-flex">
                <div className="self-stretch h-11 flex-col justify-start items-start gap-1.5 flex">
                  <div className="self-stretch px-3.5 py-2.5 bg-white rounded-lg shadow border border-[#cfd4dc] justify-start items-center gap-2 inline-flex">
                    <div className="grow shrink basis-0 h-6 justify-start items-center gap-2 flex">
                      <div className="grow shrink basis-0 text-[#0f1728] text-base font-normal font-['Inter'] leading-normal">
                        1.0.0
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch h-px bg-[#eaecf0]" />
            <div className="self-stretch justify-start items-start gap-8 inline-flex">
              <div className="w-[280px] flex-col justify-start items-start inline-flex">
                <div className="self-stretch text-[#344053] text-sm font-semibold font-['Inter'] leading-tight">
                  Documentation
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DetailPage
