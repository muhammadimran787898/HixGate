import React from 'react'
import { CContainer, CRow, CCol } from '@coreui/react'
import UndrawNoData from '../assets/undraw/undraw_no_data_re_kwbl.svg'

const EmptyPage = () => {
  return (
    <CContainer className="flex h-[80vh] justify-center items-center bg-white">
      <CRow>
        <CCol className="text-center">
          <div>
            <img
              src={UndrawNoData}
              alt="No data illustration"
              className=" mx-auto w-full max-h-40"
            />
          </div>
          {/* SVG Illustration */}
          <h1 className="text-2xl font-bold">No Data Available</h1>
          <p className="text-gray-700">There is currently no data to display.</p>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default EmptyPage
