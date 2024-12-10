import React, { useState, useEffect } from 'react'
import SystemCard from './components/SystemCard'
import { json, Link } from 'react-router-dom'
import { cilNotes } from '@coreui/icons'
import { useCertificationSystems } from '@src/hooks/useCertificationSystems'

const data = [
  {
    icon: cilNotes,
    title: 'Lab Management System',
    status: 'Purchased',
    approved: true,
    iconBg: 'bg-indigo-600',
  },
]

export default function Certification() {
  const [selected, setSelected] = useState(true)
  const {
    isLoading,
    error,
    certifiedSystems,
    fetchAllCertifiedSystems,
    fetchSingleCertifiedSystem,
  } = useCertificationSystems()

  const fetchSystem = async () => {
    await fetchSingleCertifiedSystem('System A')
  }

  useEffect(() => {
    fetchSystem()
  }, [])

  const dataArray = Object.entries(certifiedSystems)

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <>
      <div className="flex-col justify-start items-start gap-8 inline-flex w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full items-center">
          <div className="">
            <div className="w-1/3 max-w-sm flex flex-col  text-center ">
              <div className="flex flex-col justify-start">
                <div className="relative w-full rounded-md border h-10 bg-gray-200">
                  <div className="relative w-auto h-full flex items-center ">
                    <div
                      onClick={() => setSelected(!selected)}
                      className="w-full flex justify-center  text-gray-400 cursor-pointer mx-2"
                    >
                      <div className="w-2.5 h-2.5 relative">
                        <div className="w-2 h-2 -left-2 top-2 absolute bg-[#17b169] rounded-full" />
                      </div>
                      <button>Pending</button>
                    </div>
                    <div
                      onClick={() => setSelected(!selected)}
                      className="w-full flex justify-center  text-gray-400 cursor-pointer"
                    >
                      <button>Approved</button>
                    </div>
                  </div>

                  <span
                    className={`shadow text-sm flex items-center justify-center w-1/2 rounded h-full transition duration-150 ease-linear top-0 absolute ${
                      selected
                        ? ' text-black font-semibold bg-white !rounded-r-none '
                        : 'left-1/2  bg-[#176bb1] text-white !rounded-l-none'
                    }`}
                  >
                    {selected ? 'Pending' : 'Approved'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Certify New System Button */}
          <div className="justify-self-center sm:justify-self-end">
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
        </div>

        <div className="flex-col justify-start items-start gap-5 inline-flex">
          <div className="justify-start items-start gap-4 inline-flex">
            <div className="grow shrink basis-0 self-stretch flex-col justify-center items-start gap-1 inline-flex">
              <div className="self-stretch text-[#0f1728] text-lg font-semibold leading-7">
                Approved System Certificates
              </div>
              <div className="self-stretch text-[#475466] text-sm font-normal  leading-tight">
                View all approved certifications for your systems. Click on a certificate to see
                detailed information.
              </div>
            </div>
          </div>
        </div>
        {console.log(certifiedSystems, data, 'data')}

        {selected ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataArray.map(([key, value], index) => (
              <SystemCard
                key={index}
                title={data.doctype || 'N/A'} // Example: data.doctype for title
                status={data.docstatus || 'N/A'} // Example: data.docstatus for status
                approved={data.approved || 'N/A'} // Example: data.approved for approved
                icon={data.system_logo || 'default-icon.png'} // Default fallback icon
              />
            ))}
          </div>
        ) : null}
      </div>
    </>
  )
}
