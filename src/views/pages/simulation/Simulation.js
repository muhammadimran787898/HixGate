import React, { useState } from 'react'
import PatientModal from '../../../components/simulation/PatientModal'
import FacilityModal from '../../../components/simulation/FacilityModal'
import PractitionerModal from '../../../components/simulation/PractitionerModal'
import ClaimsModal from '../../../components/simulation/ClaimsModal'
import EligibilityModal from '../../../components/simulation/EligibilityModal'

const Simulation = () => {
  const [isModalOpen, setModalOpen] = useState(false)
  const [isFacilityModalOpen, setFacilityModalOpen] = useState(false)
  const [isPractitionerModalOpen, setPractitionerModalOpen] = useState(false)
  const [isFetchClaimModalOpen, setFetchClaimModalOpen] = useState(false)
  const [isEligibilityModalOpen, setEligibilityModalOpen] = useState(false)
  return (
    <div>
      <div className="w-5/6 m-auto ">
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Simulate CR Client
        </button>

        <button
          onClick={() => setEligibilityModalOpen(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Simulate Eligibility Check
        </button>

        <button
          onClick={() => setFacilityModalOpen(true)}
          className=" ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Simulate Facility Search
        </button>

        <button
          onClick={() => setPractitionerModalOpen(true)}
          className=" ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Simulate Practitioner Search
        </button>

        <div className="p-6 bg-white rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-3">Claims Status Lookup Simulation</h2>
          <p className="text-gray-700 mb-4">
            This simulation demonstrates how your HMIS should implement the claims status lookup
            functionality. It shows the expected user interface and behavior for querying claim
            statuses from the HIE using unique claim IDs.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <p className="text-sm text-blue-800">
              <strong>Implementation Note:</strong> Your HMIS should provide a similar interface for
              healthcare providers to check claim status in real-time, including proper display of
              different status types.
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={() => setFetchClaimModalOpen(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Simulate Fetch Claims Status
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Click to view a working demonstration of the claims status lookup functionality
            </p>
          </div>
        </div>
      </div>

      <ClaimsModal isOpen={isFetchClaimModalOpen} onClose={() => setFetchClaimModalOpen(false)} />
      <PatientModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      <FacilityModal isOpen={isFacilityModalOpen} onClose={() => setFacilityModalOpen(false)} />
      <PractitionerModal
        isOpen={isPractitionerModalOpen}
        onClose={() => setPractitionerModalOpen(false)}
      />
      <EligibilityModal
        isOpen={isEligibilityModalOpen}
        onClose={() => setEligibilityModalOpen(false)}
      />
    </div>
  )
}

export default Simulation
