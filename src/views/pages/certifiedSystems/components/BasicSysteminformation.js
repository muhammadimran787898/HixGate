import React, { useState } from 'react'
import { CButton, CFormSelect } from '@coreui/react'
import { useFormContext } from 'react-hook-form'
import imagetoBase64 from '@src/utils/imagetoBase64'
import ImageUpload from './UploadDocuments/ImageUpload'

const BasicSysteminformation = ({ handleNext, handleBack }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext()

  const systemSource = watch('system_source')
  const showVendorFields =
    systemSource === 'licensed software' || systemSource === 'Commercial software'

  return (
    <div className="space-y-4">
      <div className="text-lg font-semibold leading-loose text-gray-900 max-md:max-w-full">
        Basic System Information
      </div>

      <div>
        <ImageUpload register={register} setValue={setValue} />
      </div>

      <div className="flex flex-col w-full space-y-4">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
              System Name<span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Enter System Name"
              className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-300 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('system_name', { required: 'System Name is required' })}
            />
            {errors.system_name && (
              <p className="text-red-500 text-sm">{errors.system_name.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
              Current version number
            </label>

            <input
              type="text"
              placeholder="Current version number"
              className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('version_number')}
            />

            {errors.version_number && (
              <p className="text-red-500 text-sm">{errors.version_number.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
              System Type <span className="text-red-500">*</span>
            </label>

            <CFormSelect
              className="block w-full px-3 py-3 mb-3 text-black text-10 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              aria-label="Large select example"
              {...register('type_of_application', { required: 'Application Type is required' })}
            >
              <option value="">Select System Type</option>
              <option value="Hospital Management Information System (HMIS)">
                Hospital Management Information System (HMIS)
              </option>
              {/* Add more options as needed */}
            </CFormSelect>

            {errors.type_of_application && (
              <p className="text-red-500 text-sm">{errors.type_of_application.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
              System Source <span className="text-red-500">*</span>
            </label>
            <CFormSelect
              className="block w-full px-3 py-3 mb-3 text-black text-10 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              aria-label="Large select example"
              {...register('system_source', { required: 'System Source is required' })}
            >
              <option value="">Select System Source</option>
              <option value="Custom software">Custom software</option>
              <option value="Open Source software">Open source Software</option>
              <option value="Commercial software">Commercial Software</option>
              <option value="licensed software">Licensed Software</option>
            </CFormSelect>

            {errors.system_source && (
              <p className="text-red-500 text-sm">{errors.system_source.message}</p>
            )}
          </div>
        </div>

        {showVendorFields && (
          <div className="flex flex-col w-full space-y-4 mt-4">
            {/* Vendor Name */}
            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
                Vendor Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Vendor Name"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendor_name', { required: 'Vendor Name is required' })}
              />
              {errors.vendor_name && (
                <p className="text-red-500 text-sm">{errors.vendor_name.message}</p>
              )}
            </div>

            {/* Vendor Email */}
            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
                Vendor Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter Vendor Email"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendor_email', {
                  required: 'Vendor Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address',
                  },
                })}
              />
              {errors.vendor_email && (
                <p className="text-red-500 text-sm">{errors.vendor_email.message}</p>
              )}
            </div>

            {/* Vendor Contact (Phone Number) */}

            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
                Vendor Contact (Phone Number) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="+254..."
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendor_phone_number', {
                  required: 'Vendor Phone Number is required',
                  pattern: {
                    value: /^\+254[0-9]{9}$/,
                    message: 'Phone number must start with 07 and be 10 digits long',
                  },
                })}
              />
              {errors.vendor_phone_number && (
                <p className="text-red-500 text-sm">{errors.vendor_phone_number.message}</p>
              )}
            </div>

            {/* Vendor Website */}
            <div>
              <label className="block mb-2 text-md text-gray-600 dark:text-gray-600">
                Vendor Website
              </label>
              <input
                type="url"
                placeholder="Enter Vendor Website"
                className="block w-full px-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-400 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                {...register('vendor_website', {
                  pattern: {
                    value: /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\/\w\-.]*)*\/?$/,
                    message: 'Invalid URL',
                  },
                })}
              />
              {errors.vendor_website && (
                <p className="text-red-500 text-sm">{errors.vendor_website.message}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BasicSysteminformation
