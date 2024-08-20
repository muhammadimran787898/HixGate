import React from 'react'
import { CCard, CCardBody, CCardHeader } from '@coreui/react'
import { cilLibraryAdd } from '@coreui/icons'
import CIcon from '@coreui/icons-react'

const NewFacilityRegistration = () => {
  return (
    <>
      <CCard className="my-3 bg-blue-100 dark:bg-blue-800">
        <CCardHeader>Existing Facility</CCardHeader>
        <CCardBody
          className="text-center p-4 bg-gray-50 dark:text-white flex flex-col justify-center items-center cursor-pointer"
          //   onClick={handleRequestNewAuth}
        >
          <CIcon icon={cilLibraryAdd} height={100} className="text-gray-500  mb-2" />
          <h5 className="text-xl font-bold ">Request New Auth</h5>
        </CCardBody>
      </CCard>

      <CCard className="my-3 bg-blue-100 dark:bg-blue-800">
        <CCardHeader>New Facility</CCardHeader>
        <CCardBody
          className="text-center p-4 bg-gray-50 dark:text-white flex flex-col justify-center items-center cursor-pointer"
          //   onClick={handleRequestNewAuth}
        >
          <CIcon icon={cilLibraryAdd} height={100} className="text-gray-500  mb-2" />
          <h5 className="text-xl font-bold ">Register New Organization</h5>
        </CCardBody>
      </CCard>
    </>
  )
}

export default NewFacilityRegistration
