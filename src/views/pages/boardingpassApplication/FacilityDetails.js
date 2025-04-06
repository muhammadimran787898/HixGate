import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAtom } from 'jotai'
import { authAtoms } from '@src/state/atoms/index'
import { useFetchUserOrganizations } from '@src/hooks/useApiHooks'
import {
  Building2,
  FileText,
  MapPin,
  Map,
  Navigation,
  User,
  Mail,
  CreditCard,
  Phone,
  ArrowLeft,
} from 'lucide-react'

const FacilityDetails = () => {
  const { name } = useParams()
  const { currentUserEmailAtom } = authAtoms
  const [currentUserEmail] = useAtom(currentUserEmailAtom)
  const { organizations, isLoading: orgLoading } = useFetchUserOrganizations(currentUserEmail)
  const [organization, setOrganization] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (organizations.length > 0) {
      const foundOrganization = organizations.find((p) => p.name === name)
      setOrganization(foundOrganization || null)
      setLoading(false)
    } else if (!orgLoading) {
      setLoading(false)
    }
  }, [name, organizations, orgLoading])

  const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="mr-3 mt-1 text-[#176BB1]">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-gray-800 font-medium">{value || 'N/A'}</p>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#176BB1]"></div>
      </div>
    )
  }

  if (!organization) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto mt-8">
        <div className="text-center">
          <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">Facility Not Found</h3>
          <p className="mt-2 text-gray-500">We couldn't find details for the requested facility.</p>
          <button
            onClick={() => window.history.back()}
            className="mt-6 inline-flex items-center px-4 py-2 bg-[#176BB1] text-white rounded-md hover:bg-blue-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="">
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center">
          <Building2 className="h-10 w-10 text-[#176BB1] mr-4" />
          <div>
            <h2 className="text-xl font-bold text-gray-800">{organization.name}</h2>
            <p className="text-gray-500">
              Facility Registration: {organization?.facility_registration_number || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <MapPin className="mr-2 h-5 w-5 text-[#176BB1]" />
            Location Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem icon={<Map size={18} />} label="County" value={organization?.county} />
            <InfoItem icon={<Map size={18} />} label="Subcounty" value={organization?.sub_county} />
            <InfoItem
              icon={<Navigation size={18} />}
              label="Physical Location"
              value={organization?.physical_address}
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <User className="mr-2 h-5 w-5 text-[#176BB1]" />
            Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem
              icon={<User size={18} />}
              label="Contact Name"
              value={organization?.contact_name}
            />
            <InfoItem
              icon={<Mail size={18} />}
              label="Contact Email"
              value={organization?.contact_person_email}
            />
            <InfoItem
              icon={<CreditCard size={18} />}
              label="Contact ID"
              value={organization?.contact_id_number}
            />
            <InfoItem
              icon={<Phone size={18} />}
              label="Contact Phone"
              value={organization?.contact_telephone}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={() => window.history.back()}
            className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default FacilityDetails
