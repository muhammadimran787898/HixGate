import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { CCard, CCardBody, CSpinner } from '@coreui/react'
import { useAtom } from 'jotai'

import { authAtoms } from '@src/state/atoms/index'
import { useFetchUserOrganizations } from '@src/hooks/useApiHooks'

const FacilityDetails = () => {
  const { name } = useParams()

  const { currentUserEmailAtom } = authAtoms
  const [currentUserEmail] = useAtom(currentUserEmailAtom)

  const {
    organizations,
    isLoading: orgLoading,
    isError: orgError,
  } = useFetchUserOrganizations(currentUserEmail)

  const [organization, setOrganization] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const findOrganization = () => {
      const foundOrganization = organizations.find((p) => p.name === name)
      setOrganization(foundOrganization || null)
      setLoading(false)
    }

    if (organizations.length > 0) {
      findOrganization()
    } else {
      setLoading(false)
    }
  }, [name, organizations])

  if (loading) {
    return (
      <CCard className="border-0 shadow-lg w-5/6 m-auto">
        <CCardBody className="p-6">
          <CSpinner color="primary" />
        </CCardBody>
      </CCard>
    )
  }

  if (!organization) {
    return (
      <CCard className="border-0 shadow-lg w-5/6 m-auto">
        <CCardBody className="p-6">
          <div>Facility not found</div>
        </CCardBody>
      </CCard>
    )
  }

  return (
    <CCard className="border-0 shadow-sm w-5/6 mx-auto">
      <CCardBody className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-[#176BB1] flex items-center">Facility Details</h3>
        </div>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Name:</strong> {organization.name}
              </p>
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Registration NO:</strong>{' '}
                {organization?.facility_registration_number}
              </p>

              <p className="flex items-center text-gray-700">
                <strong className="mr-2">County:</strong> {organization?.county}
              </p>

              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Subcounty:</strong> {organization?.sub_county}
              </p>

              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Physical location:</strong>{' '}
                {organization?.physical_address}
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Contact Name:</strong>{' '}
                {organization?.contact_name || 'N/A'}
              </p>
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Contact Email:</strong>{' '}
                {organization?.contact_person_email}
              </p>
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Contact ID:</strong>{' '}
                {organization?.contact_id_number || 'N/A'}
              </p>
              <p className="flex items-center text-gray-700">
                <strong className="mr-2">Contact Phone:</strong> {organization?.contact_telephone}
              </p>
            </div>
          </div>
        </div>
      </CCardBody>
    </CCard>
  )
}

export default FacilityDetails
