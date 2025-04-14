import { useState } from "react";
import claims from "../../mockapi/claimstatus.json"
const ClaimsModal = ({ isOpen, onClose }) => {
      const [searchTerm, setSearchTerm] = useState("");
      const [searchType, setSearchType] = useState("claim_id"); // Default to ID search
      const [searchTriggered, setSearchTriggered] = useState(false);
     
      const [filteredSearch, setFilteredSearch] = useState([]);
    
      // const claims = [
      //   { claim_id: 33567890, bundle_id: "ED4GFLDJ23", name: "John Doe", status:"draft"},
      //   { claim_id: 33557870, bundle_id: "", name: "Fatma Abdalla",status:"cancelled" },
      //   { claim_id: 23908890, bundle_id: "KPK4GFH126", name: "Jane Mombali", status:"approved" },
      // ];
    
      // Function to handle search when button is clicked
      const handleSearch = () => {
        if (searchTerm.trim() === "") {
          setFilteredSearch([]); // Clear results if input is empty
          setSearchTriggered(false);
        } else {
          setSearchTriggered(true);
          setFilteredSearch(
            claims.filter((claim) =>
              // user[searchType].toString().toLowerCase().includes(searchTerm.toLowerCase())
            claim[searchType].toString().toLowerCase() === searchTerm.toLowerCase()
            )
          );
        }
        console.log("data: ",filteredSearch)
      };
    
      if (!isOpen) return null;
    return (
        <div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        {/* <div className="bg-white p-6 rounded-xl shadow-lg w-[390px] md:w-[1000px]"> */}
        <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Fetch Claims Status</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
              ✕
            </button>
          </div>
          <div className="my-3 ">
            <h4 className="font-bold">Sample IDs for testing</h4>
            <ul>
              <li>- 71a3306e-e6ad-40b6-86c4-08b9d82f9e3a-1b177f362</li>
              <li>- e8c5be92-65fb-4024-9e76-3cfb72f34061-f2c2c8098</li>
              <li>- a5b23cc8-8a29-4c71-a7e9-cf87627a1d35-b0a2f5f04</li>
             

            </ul>
          </div>
  
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-2">
            <select
              className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="claim_id">Claim ID</option>
              {/* <option value="bundle_id">Bundle ID</option> */}
            </select>
            <input
              type="text"
              placeholder={`Search by ${searchType === "claim_id" ? "Claim ID" : "Bundle ID"}...`}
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
  
          {/* Search Results */}
          {searchTriggered && (
            <>
              {filteredSearch.length > 0 ? (
                filteredSearch.map((claim) => (
                  <div key={claim.claim_id} className="m-2 bg-gray-100 py-3 px-2 w-56 rounded-md border border-slate-200">
                    
                    <div className="flex flex-col gap-3">
                      

                      { claim.message==='approved'?(<span className="bg-green-500  border border-green-300 w-20 rounded-full text-center text-white p-0.5">approved</span>):claim.message==='cancelled'?(<span className="bg-red-500   border border-red-300 rounded-full w-20 text-center text-white p-0.5">cancelled</span>):(<span className="bg-orange-400 rounded-full  border border-orange-300 w-20 text-center text-white p-0.5">draft</span>)}
                    </div>
              
  

                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm mt-4">No results found</p>
              )}
            </>
          )}
        </div>
      </div>


    );
}

export default ClaimsModal;
