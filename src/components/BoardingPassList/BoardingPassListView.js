import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'
import { capitalizeFirstLetter } from '@src/utils/CapitalizeFirstLetter'

const BoardingPass = ({ boardingPasses }) => {
  const navigate = useNavigate()
  const [currentBoardingPasses, setCurrentBoardingPasses] = useState([])

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      case 'pending':
        return 'bg-blue-100 text-blue-800'
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getAuthTypeStyle = (type) => {
    return type === 'U' ? 'bg-gray-100' : 'bg-green-50'
  }

  return (
    <div className="w-full m-auto">
      <CTable hover responsive className="shadow-sm">
        <CTableHead>
          <CTableRow className="bg-light">
            <CTableHeaderCell scope="col">Pass ID</CTableHeaderCell>
            <CTableHeaderCell scope="col">Organization</CTableHeaderCell>
            <CTableHeaderCell scope="col">System Name</CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">
              Type
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">
              Status
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">
              Created On
            </CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">
              Details
            </CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {Array.isArray(boardingPasses) && boardingPasses.length > 0 ? (
            boardingPasses.map((pass, index) => (
              <CTableRow
                key={index}
                className={`cursor-pointer transition-all duration-300 hover:bg-gray-200 ${getAuthTypeStyle(pass.authorization_type)}`}
              >
                <CTableDataCell>
                  <span className="text-[#176BB1]">{pass.pass_id}</span>
                </CTableDataCell>
                <CTableDataCell>
                  <span className="py-1 rounded-md text-sm">{pass.organization}</span>
                </CTableDataCell>
                <CTableDataCell>
                  <span className="text-center">{pass.system_name}</span>
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  <span className="text-center font-semibold">
                    {pass.authorization_type === 'U' ? 'UAT' : 'Prod'}
                  </span>
                </CTableDataCell>
                <CTableDataCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center justify-center ${getStatusColor(pass.workflow_state)}`}
                  >
                    <span
                      className="w-2 h-2 mr-1.5 rounded-full"
                      style={{ backgroundColor: 'currentColor' }}
                    ></span>
                    {capitalizeFirstLetter(pass.workflow_state)}
                  </span>
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  <span className="text-center">
                    {new Date(pass.creation).toLocaleDateString()}
                  </span>
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  <span
                    className="bg-[#176BB1] text-white px-2 py-1 rounded-md text-sm cursor-pointer"
                    onClick={() => navigate(`/boarding-pass/${pass.pass_id}`)}
                  >
                    View
                  </span>
                </CTableDataCell>
              </CTableRow>
            ))
          ) : (
            <CTableRow>
              <CTableDataCell colSpan="7" className="text-center py-4">
                No boarding passes available
              </CTableDataCell>
            </CTableRow>
          )}
        </CTableBody>
      </CTable>
    </div>
  )
}

export default BoardingPass
