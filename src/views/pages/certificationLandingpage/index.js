import React, { useState, useEffect } from 'react'
import SystemCard from './components/SystemCard'
import { Link } from 'react-router-dom'
import { getCookie } from '@src/utils/CookieUtils'
import { useCertificationSystems } from '@src/hooks/useCertificationSystems.js'
import { useFetchCertificationSystem } from './components/fetcher.js'
import { useGlobalData } from '@src/GlobalDataContext'
import { useAtom, useSetAtom, atom } from 'jotai'
import PendingButton from './components/pendignbutton'
import ApprovedButton from './components/approvedbutton'
import { Trash2 } from 'lucide-react'

// import { systemCertificationAtom as systemCertificationAtom } from '@src/state/atoms/systemCertification'

export const systemCertificationAtom = atom([])
export default function Certification() {
  const [selected, setSelected] = useState(true)
  const loggedInUserEmail = getCookie('loggedInUserEmail')
  const { setcertificationcount } = useGlobalData()

  const setSystemCertification = useSetAtom(systemCertificationAtom) // Setter for the atom
  const [certificationData] = useAtom(systemCertificationAtom) // Getter for the atom
  const { certificationSystem, isLoading, isError } = useFetchCertificationSystem(loggedInUserEmail)
  const { deleteCertificationSystem } = useCertificationSystems()
  const totalCount = certificationSystem.length
  setcertificationcount(totalCount)

  useEffect(() => {
    if (!isError && certificationSystem && certificationSystem.length > 0) {
      console.log('Fetched Data:', certificationSystem)
      setSystemCertification(certificationSystem) // Update the atom
    }
  }, [certificationSystem, isError, setSystemCertification])

  const filteredData = certificationSystem.filter((item) => item.docstatus == selected)

  const handleDelete = async (systemName) => {
    try {
      await deleteCertificationSystem(systemName)
    } catch (error) {
      console.error('Delete failed:', error)
    }
  }
  return (
    <>
      <div className="flex-col justify-start items-start gap-8 inline-flex w-full">
        <div className="grid grid-cols-1 md:grid-cols-2   gap-4 w-full items-center">
          <div className="w-full max-w-md  flex  flex-col text-center">
            <div className="flex flex-col justify-start">
              <div className="relative w-full rounded-md border h-10 bg-gray-200">
                <div className="relative w-full h-full flex flex-wrap items-center">
                  {/* Pending Button */}
                  <div
                    onClick={() => setSelected(false)}
                    className="w-1/2 flex justify-center items-center text-gray-400 cursor-pointer"
                  >
                    <div className="w-2.5 h-2.5 relative">
                      <div className="w-2 h-2 -left-2 top-0.5 absolute bg-yellow-400 rounded-full" />
                    </div>
                    <span className="ml-2">Pending</span>
                  </div>

                  {/* Approved Button */}
                  <div
                    onClick={() => setSelected(true)}
                    className="w-1/2 flex justify-center items-center text-gray-400 cursor-pointer"
                  >
                    <div className="w-2.5 h-2.5 relative">
                      <div className="w-2 h-2 -left-2 top-0.5 absolute bg-[#17b169] rounded-full" />
                    </div>
                    <span className="ml-2">Approved</span>
                  </div>
                </div>

                {/* Selection Indicator */}
                <span
                  className={`shadow text-sm flex items-center justify-center w-1/2 rounded h-full transition duration-150 ease-linear top-0 absolute ${
                    selected === false
                      ? 'bg-[#176bb1] text-white font-semibold !rounded-r-none'
                      : 'left-1/2 bg-[#176bb1] text-white font-semibold !rounded-l-none'
                  }`}
                >
                  {selected == false ? 'Pending' : 'Approved'}
                </span>
              </div>
            </div>
          </div>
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

        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 w-full gap-4">
          {/* //// */}
          {filteredData?.map((data, index) => (
            <SystemCard
              key={index}
              name={data.name}
              title={data.system_name}
              source={data.system_source} // Example: data.description for description
              status={data.docstatus} // Example: data.docstatus for status
              icon={data.system_logo} // Default fallback icon
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </>
  )
}
