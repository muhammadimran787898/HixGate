import React ,{useState}from 'react';
import PatientModal from '../../../components/simulation/PatientModal'
import FacilityModal from '../../../components/simulation/FacilityModal'
import PractitionerModal from '../../../components/simulation/PractitionerModal'
import ClaimsModal from '../../../components/simulation/ClaimsModal'
import EligibilityModal from '../../../components/simulation/EligibilityModal'
const Simulation = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [isFacilityModalOpen, setFacilityModalOpen] = useState(false);
    const [isPractitionerModalOpen, setPractitionerModalOpen] = useState(false);
    const [isFetchClaimModalOpen,setFetchClaimModalOpen] = useState(false);
    const [isEligibilityModalOpen,setEligibilityModalOpen] = useState(false);
    return (
        <div>
        
        <div className="flex flex-col md:flex-row gap-3">
        <button onClick={() => setModalOpen(true)}  className="px-4 py-2 bg-blue-500 text-white rounded-lg">
        Simulate CR Client
        </button>

        <button onClick={() => setEligibilityModalOpen(true)}  className="px-4 py-2 bg-blue-500 text-white rounded-lg">
        Simulate Eligibility Check
        </button>

        <button onClick={() => setFacilityModalOpen(true)} className=" ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg">
        Simulate Facility Search
        </button>

        <button onClick={() => setPractitionerModalOpen(true)} className=" ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg">
        Simulate Practitioner Search
        </button>

        
        <button
        onClick={() => setFetchClaimModalOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
        Simulate Fetch Claims Status
        </button>   




        </div>
        
        
        
        <ClaimsModal isOpen={isFetchClaimModalOpen} onClose={() => setFetchClaimModalOpen(false)} />
        <PatientModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
        <FacilityModal isOpen={isFacilityModalOpen} onClose={() => setFacilityModalOpen(false)} />
        <PractitionerModal isOpen={isPractitionerModalOpen} onClose={() => setPractitionerModalOpen(false)} />
        <EligibilityModal isOpen={isEligibilityModalOpen} onClose={() => setEligibilityModalOpen(false)} />
        </div>
    );
}

export default Simulation;
