import React, { useState } from 'react'
import { X, Info, Copy, ChevronDown, ChevronUp, Search, AlertCircle } from 'lucide-react'
import claims from '../../mockapi/claimstatus.json'

const ClaimsModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchType, setSearchType] = useState('claim_id')
  const [searchTriggered, setSearchTriggered] = useState(false)
  const [filteredSearch, setFilteredSearch] = useState([])
  const [showSamples, setShowSamples] = useState(true)
  const [tooltipVisible, setTooltipVisible] = useState(false)

  const sampleIds = [
    '71a3306e-e6ad-40b6-86c4-08b9d82f9e3a-1b177f362',
    'e8c5be92-65fb-4024-9e76-3cfb72f34061-f2c2c8098',
    'a5b23cc8-8a29-4c71-a7e9-cf87627a1d35-b0a2f5f04',
  ]

  const copyToClipboard = (text) => {
    setSearchTerm(text)
    navigator.clipboard.writeText(text)
  }

  const handleSearch = () => {
    if (searchTerm.trim() === '') {
      setFilteredSearch([])
      setSearchTriggered(false)
    } else {
      setSearchTriggered(true)
      setFilteredSearch(
        claims.filter(
          (claim) => claim[searchType].toString().toLowerCase() === searchTerm.toLowerCase(),
        ),
      )
    }
    console.log('data: ', filteredSearch)
  }

  if (!isOpen) return null

  return (
    <div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-xl font-semibold text-gray-800">Fetch Claims Status</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sample IDs section (collapsible) */}
        <div className="bg-gray-50 rounded-md p-4 mb-6">
          <button
            onClick={() => setShowSamples(!showSamples)}
            className="flex justify-between items-center w-full text-left font-medium text-gray-700"
          >
            <div className="flex items-center">
              <Info size={16} className="text-blue-500 mr-2" />
              <span>Sample IDs for testing</span>
            </div>
            {showSamples ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          {showSamples && (
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              {sampleIds.map((id, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between p-2 bg-white rounded border border-gray-200"
                >
                  <span className="font-mono text-xs truncate mr-2">{id}</span>
                  <button
                    onClick={() => copyToClipboard(id)}
                    className="text-gray-500 hover:text-blue-500 p-1"
                    aria-label="Copy to clipboard"
                  >
                    <Copy size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="flex items-center mb-2">
            <label htmlFor="searchType" className="font-medium text-gray-700 mr-2">
              Search By
            </label>
            <div className="relative">
              <button
                className="text-gray-400 hover:text-blue-500 focus:outline-none"
                onMouseEnter={() => setTooltipVisible(true)}
                onMouseLeave={() => setTooltipVisible(false)}
                aria-label="Information about search types"
              >
                <Info size={16} />
              </button>
              {tooltipVisible && (
                <div className="absolute z-10 w-64 p-3 bg-gray-800 text-white text-sm rounded shadow-lg -left-32 top-6">
                  Enter the exact Claim ID to find the status of your claim. Sample IDs are provided
                  above for testing.
                  <div className="absolute w-3 h-3 bg-gray-800 transform rotate-45 -top-1 left-32"></div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-2">
            <select
              id="searchType"
              className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="claim_id">Claim ID</option>
            </select>
            <input
              type="text"
              placeholder={`Search by ${searchType === 'claim_id' ? 'Claim ID' : 'Bundle ID'}...`}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="bg-slate-900 text-white rounded-lg p-2 hover:bg-slate-700 flex items-center justify-center gap-2"
            >
              <Search size={18} />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Search Results */}
        <div className="mt-4">
          {searchTriggered && (
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">Search Results</h3>
              {filteredSearch.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {filteredSearch.map((claim) => (
                    <div
                      key={claim.claim_id}
                      className="bg-white p-4 rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-sm text-gray-500">Claim ID:</p>
                          <p className="font-mono text-sm font-medium">{claim.claim_id}</p>
                        </div>
                        <div>
                          {claim.message === 'approved' ? (
                            <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full border border-green-200">
                              Approved
                            </span>
                          ) : claim.message === 'cancelled' ? (
                            <span className="bg-red-100 text-red-800 text-xs font-medium px-3 py-1 rounded-full border border-red-200">
                              Cancelled
                            </span>
                          ) : (
                            <span className="bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded-full border border-orange-200">
                              Draft
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <AlertCircle size={40} className="text-gray-400 mb-2" />
                  <p className="text-gray-600 font-medium">No results found</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Please check the claim ID and try again
                  </p>
                </div>
              )}
            </div>
          )}

          {!searchTriggered && (
            <div className="border border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-center">
              <Search size={40} className="text-gray-300 mb-2" />
              <p className="text-gray-500">Enter a claim ID and click Search to view status</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ClaimsModal

// import { useState } from "react";
// import claims from "../../mockapi/claimstatus.json"
// const ClaimsModal = ({ isOpen, onClose }) => {
//       const [searchTerm, setSearchTerm] = useState("");
//       const [searchType, setSearchType] = useState("claim_id"); // Default to ID search
//       const [searchTriggered, setSearchTriggered] = useState(false);

//       const [filteredSearch, setFilteredSearch] = useState([]);

//       // const claims = [
//       //   { claim_id: 33567890, bundle_id: "ED4GFLDJ23", name: "John Doe", status:"draft"},
//       //   { claim_id: 33557870, bundle_id: "", name: "Fatma Abdalla",status:"cancelled" },
//       //   { claim_id: 23908890, bundle_id: "KPK4GFH126", name: "Jane Mombali", status:"approved" },
//       // ];

//       // Function to handle search when button is clicked
//       const handleSearch = () => {
//         if (searchTerm.trim() === "") {
//           setFilteredSearch([]); // Clear results if input is empty
//           setSearchTriggered(false);
//         } else {
//           setSearchTriggered(true);
//           setFilteredSearch(
//             claims.filter((claim) =>
//               // user[searchType].toString().toLowerCase().includes(searchTerm.toLowerCase())
//             claim[searchType].toString().toLowerCase() === searchTerm.toLowerCase()
//             )
//           );
//         }
//         console.log("data: ",filteredSearch)
//       };

//       if (!isOpen) return null;
//     return (
//         <div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//         {/* <div className="bg-white p-6 rounded-xl shadow-lg w-[390px] md:w-[1000px]"> */}
//         <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
//           {/* Header */}
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-lg font-semibold">Fetch Claims Status</h2>
//             <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
//               ✕
//             </button>
//           </div>
//           <div className="my-3 ">
//             <h4 className="font-bold">Sample IDs for testing</h4>
//             <ul>
//               <li>- 71a3306e-e6ad-40b6-86c4-08b9d82f9e3a-1b177f362</li>
//               <li>- e8c5be92-65fb-4024-9e76-3cfb72f34061-f2c2c8098</li>
//               <li>- a5b23cc8-8a29-4c71-a7e9-cf87627a1d35-b0a2f5f04</li>

//             </ul>
//           </div>

//           {/* Search Bar */}
//           <div className="flex flex-col md:flex-row gap-2">
//             <select
//               className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               value={searchType}
//               onChange={(e) => setSearchType(e.target.value)}
//             >
//               <option value="claim_id">Claim ID</option>
//               {/* <option value="bundle_id">Bundle ID</option> */}
//             </select>
//             <input
//               type="text"
//               placeholder={`Search by ${searchType === "claim_id" ? "Claim ID" : "Bundle ID"}...`}
//               className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <button
//               onClick={handleSearch}
//               className="bg-slate-900 text-white rounded-md p-2 hover:bg-slate-700"
//             >
//               Search
//             </button>
//           </div>

//           {/* Search Results */}
//           {searchTriggered && (
//             <>
//               {filteredSearch.length > 0 ? (
//                 filteredSearch.map((claim) => (
//                   <div key={claim.claim_id} className="m-2 bg-gray-100 py-3 px-2 w-56 rounded-md border border-slate-200">

//                     <div className="flex flex-col gap-3">

//                       { claim.message==='approved'?(<span className="bg-green-500  border border-green-300 w-20 rounded-full text-center text-white p-0.5">approved</span>):claim.message==='cancelled'?(<span className="bg-red-500   border border-red-300 rounded-full w-20 text-center text-white p-0.5">cancelled</span>):(<span className="bg-orange-400 rounded-full  border border-orange-300 w-20 text-center text-white p-0.5">draft</span>)}
//                     </div>

//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-sm mt-4">No results found</p>
//               )}
//             </>
//           )}
//         </div>
//       </div>

//     );
// }

// export default ClaimsModal;
