import React,{useState} from 'react';
import eligibility from "../../mockapi/eligibility.json"
const EligibilityModal = ({ isOpen, onClose }) => {

const [searchTerm, setSearchTerm] = useState("");
const [filteredSearch, setFilteredSearch] = useState([]);
const [searchType, setSearchType] = useState(0);



    if (!isOpen) return null; 
   

    const handleSearch = () => {
      const filteredResults = eligibility.filter((e) => {
          // Ensure that both the ID and search term are being compared correctly
    if(searchType===0){
   
    return  e.message.id.toString() === searchTerm
     }
          return e.message.request_id_type === parseInt(searchType) &&
                 e.message.request_id_number.toString() === searchTerm;
      });
  
      // Set filtered search
      setFilteredSearch(filteredResults);
      
      // Log directly after filtering
      console.log("Filtered Results: ", filteredResults);
  };


    return (
<div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      {/* <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px]"> */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
      {/* <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[90vh] flex flex-col"> */}


        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Eligibility Search</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            ✕
          </button>
        </div>

        <div className="my-3 ">
        <h4 className="font-bold">Sample IDs for testing</h4>
        <ul>
        <li>- <strong>Registration ID:     </strong> CR1234725102491-10 ,  CR1234725102491-12  ,  CR1234725102491-13 , CR1234725102491-11 </li>
        <li>- <strong>National ID:         </strong> 2897399  </li>
        <li>- <strong>KRA PIN:             </strong> A123456789B  </li>
        <li>- <strong>Mandate Number:      </strong> MND-KCB-20250409-83927  </li>
        <li>- <strong>Temporary ID:        </strong> TMP-2025-00129  </li>
        <li>- <strong>SHA Number:          </strong> SHA-KE-2025-104923  </li>
        <li>- <strong>Household Number:    </strong> HH-NRB-2025-01934  </li>
        <li>- <strong>Birth Notification:  </strong> BC078234619 </li>
        <li>- <strong>Refugee ID:          </strong> RFG-KE-00273841  </li>

        </ul>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-2">
        {/* setSearchType(e.target.value) */}
        <select
        className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={searchType}
        onChange={(e) => 
        
        setSearchType(parseInt(e.target.value))
        }>
        
        <option value={0}>Registration ID</option>
        <option value={1}>National ID</option>
        <option value={2}>KRA PIN</option>
        <option value={3}>Mandate Number</option>
        <option value={4}>Temporary ID </option>
        <option value={5}> SHA Number </option>
        <option value={6}> Household Number  </option>
        <option value={7}> Birth Notification</option>
        <option value={8}> Refugee ID</option>
        </select>
          <input
            type="text"
            placeholder={`Enter  ID `}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-slate-900 text-white rounded-md p-2 hover:bg-slate-700"
          >
            Search
          </button>
        </div>

{filteredSearch.length > 0 ? (
filteredSearch.map((e) => (


<div className="bg-white m-3 p-6 rounded-lg  w-fit shadow-md border border-gray-200 max-w-7xl">

<h2 className="text-xl font-semibold mb-2">Eligibility Details</h2>
<p className="text-gray-700"><strong>ID: </strong>{ e.message.id}</p>
<hr className="my-2"/>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Name:</strong>{ e.message.full_name}</p>
<p className="text-gray-700"><strong>Status:</strong>{ e.message.status === 1 ? "Not Covered" : "Covered"}</p>
<p className="text-gray-700"><strong>Eligible:</strong>{ e.message.eligible===1 ? "Yes" : "No"}</p>
<p className="text-gray-700"><strong>Eligible NHIF:</strong>{ e.message.eligible===1 ? "Yes" : "No"}</p>
<p className="text-gray-700"><strong>Reason:</strong>{ e.message.reason}</p>
<p className="text-gray-700"><strong>Solution:</strong> { e.message.possible_solution}</p>
<p className="text-gray-700"><strong>NHIF Prepaid:</strong>{ e.message.isNHIFPrepaid ? "Yes" : "No"}</p>
<p className="text-gray-700"><strong>Employment Type:</strong>{ e.message.client_portal_details?.employment_type || "N/A"}</p>
<p className="text-gray-700"><strong>Employer:</strong>{ e.message.client_portal_details?.employer_name || "N/A"}</p>
<p className="text-gray-700"><strong>Employment Status:</strong>{ e.message.isEmployed ? "Employed" : "Unemployed"}</p>
<p className="text-gray-700"><strong>Policy End Date:</strong>{ e.message.policy_end_employer || "N/A"}</p>
<p className="text-gray-700"><strong>Coverage End Date:</strong>{ e.message.coverageEndDate || "N/A"}</p>
<p className="text-gray-700"><strong>Transition Status:</strong>{ e.message.transition_status}</p>
</div>
</div> 


))
           
):( 
<>
<p className="text-gray-500 text-sm mt-4">No results found</p>   
</> ) 
      
            
}    
   
      </div>
    </div>
    );
}

export default EligibilityModal;
