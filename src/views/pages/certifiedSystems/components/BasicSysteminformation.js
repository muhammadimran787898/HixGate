import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import { useForm } from 'react-hook-form'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CNav,
  CNavItem,
  CNavLink,
  CFormSelect,
} from '@coreui/react'

const BasicSysteminformation = ({ setCurrentStep, currentStep }) => {
  const [image, setimage] = useState()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const onSubmit = (data) => {
    console.log('Form Data:', data)
  }

  const handleImageUpload = (event) => {
    console.log(event.target.files[0], 'lon')
    const file = event.target.files[0]

    setimage(file)
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-col max-w-[979px]">
          <div className="flex flex-col w-full max-md:max-w-full">
            <div className="flex gap-4 w-full max-md:max-w-full">
              <div className="flex flex-col flex-1 shrink justify-center w-full basis-0 min-w-[240px] max-md:max-w-full">
                <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
                  Basic System Information
                </div>
                <div className="mt-1 text-sm leading-none text-slate-600 max-md:max-w-full">
                  Provide the essential details of the system for certification review and approval.
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src={image} />
        <form className="grid grid-cols-1 gap-2 text-left">
          <div className="flex justify-start items-start flex-col  mt-5 ">
            <label
              htmlFor="image-upload"
              className="flex flex-col justify-center  px-6 py-4 w-full bg-white rounded-xl  cursor-pointer"
            >
              Upload Logo
              <div className="w-24 h-24 relative rounded-[200px]">
                <div className="w-24 h-24 left-0 top-0 absolute bg-[#f2f3f6] rounded-[200px] shadow border-4 border-white justify-center items-center inline-flex">
                  <div className="w-24 h-24 relative opacity-10 rounded-[200px]  border border-[#0f1728]">
                    <img src={image} />
                  </div>
                </div>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden "
                  {...register('logo', { required: true })}
                />
                <div className="w-6 h-6 left-[70px] top-[70px] absolute bg-white rounded-xl border border-[#cfd4dc] justify-center items-center inline-flex">
                  <div className="p-1 rounded-xl justify-center items-center inline-flex">
                    <div className="w-4 h-4 relative">
                      {image !== null ? (
                        <svg
                          className="text-red-500"
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          onClick={() => setimage(null)}
                        >
                          <path
                            fill="currentColor"
                            d="M16.066 8.995a.75.75 0 1 0-1.06-1.061L12 10.939L8.995 7.934a.75.75 0 1 0-1.06 1.06L10.938 12l-3.005 3.005a.75.75 0 0 0 1.06 1.06L12 13.06l3.005 3.006a.75.75 0 0 0 1.06-1.06L13.062 12z"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="currentColor"
                            d="M11 13v3q0 .425.288.713T12 17t.713-.288T13 16v-3h3q.425 0 .713-.288T17 12t-.288-.712T16 11h-3V8q0-.425-.288-.712T12 7t-.712.288T11 8v3H8q-.425 0-.712.288T7 12t.288.713T8 13zm1 9q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </label>
          </div>

          <div className="flex flex-col w-full space-y-4">
            <div className="">
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                System Name
              </label>
              <input
                type="text"
                placeholder="Enter System Name"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('systemName', { required: true })}
              />
              {errors.systemName && <p className="text-red-500 text-sm">system Name is required</p>}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                  Software / Application type dropdown
                </label>

                <CFormSelect
                  className="block w-full px-3 py-3 mb-3  text-black text-10 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                  aria-label="Large select example"
                  {...register('apllicationType', { required: true })}
                >
                  <option className="">Select System Source</option>
                  <option value="1">HIMS</option>
                </CFormSelect>

                {errors.apllicationType && (
                  <p className="text-red-500 text-sm">apllication Type is required</p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                  System Source*
                </label>
                <CFormSelect
                  className="block w-full px-3 py-3 mb-3  text-black text-10 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                  aria-label="Large select example"
                  {...register('systemSource', { required: true })}
                >
                  <option className="">Select System Source</option>
                  <option value="1">Custom software</option>
                  <option value="2">Open source</option>
                  <option value="3">Proprietary</option>
                </CFormSelect>

                {errors.systemSource && (
                  <p className="text-red-500 text-sm">system Source is required</p>
                )}
              </div>
            </div>

            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                Manufacturer/vendor name
              </label>
              <input
                type="text"
                placeholder="Manufacturer/vendor name"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendorname', { required: true })}
              />
              {errors.vendorname && <p className="text-red-500 text-sm">vendorname is required</p>}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                Vendor contact information
              </label>
              <input
                type="text"
                placeholder="Vendor contact information"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendorcontact', { required: true })}
              />

              {errors.vendorcontact && (
                <p className="text-red-500 text-sm">vendor contact is required</p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                Vendor website
              </label>
              <input
                type="text"
                placeholder="Vendor website"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendorwebsite', { required: true })}
              />
              {errors.vendorwebsite && (
                <p className="text-red-500 text-sm">vendor website is required</p>
              )}
            </div>
            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                Current version number
              </label>
              <input
                type="text"
                placeholder="Current version number*"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('currentversion', { required: true })}
              />

              {errors.currentversion && (
                <p className="text-red-500 text-sm">current version is required</p>
              )}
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
        </form>
      </div>
    </>
  )
}

export default BasicSysteminformation
