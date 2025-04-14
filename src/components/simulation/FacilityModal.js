import React,{useState} from 'react';
import facilities from "../../mockapi/facilities.json"
const FacilityModal = ({ isOpen, onClose }) => {
const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("registration_number");
const [filteredSearch, setFilteredSearch] = useState([]);


    if (!isOpen) return null; 
     const handleSearch = () => {
        setFilteredSearch(
            facilities.filter((f) =>
              // f.facility_code.toString().toLowerCase().includes(searchTerm.toLowerCase())
            // f.message['id'].toString().toLowerCase() === searchTerm.toLowerCase()
            f.message[searchType] && // Ensure the field exists
            f.message[searchType].toString().toLowerCase() === searchTerm.toLowerCase()
            )
          );
      };


    return (
<div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      {/* <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px]"> */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Facility Search</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            ✕
          </button>
        </div>

        <div className="my-3 ">
            <h4 className="font-bold">Sample IDs for testing</h4>
            <ul>
              <li>- <strong>Registration Number: </strong> GK-016512 ,  GK-016511 , GK-016510  ,  GK-016509 , GK-016508 , GK-016507 ,GK-016505</li>
              <li>- <strong>Facility Code:  </strong> 24980 , 24981  , 24982  , 24983 , 24984  , 24985  , 24986  </li>
              {/* <li>- <strong>Facility Name:  </strong>  </li> */}

            </ul>
          </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-2">
     
        <select
        className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={searchType}
        onChange={(e) => setSearchType(e.target.value)}>
        
        <option value="registration_number">Registration Number</option>
        <option value="facility_code">Facility Code</option>
        <option value="facility_owner">Facility Owner</option>
        </select>


          <input
            type="text"
            placeholder={`Search by ${searchType === "registration_number" ? "National ID" :searchType === "facility_code"? "Facility Code":searchType === "facility_owner"?"Facility Owner":""}...`}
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
filteredSearch.map((facility) => (







<div key={facility.message.facility_code} className="bg-white m-3 p-6 rounded-lg  w-fit shadow-md border border-gray-200 max-w-7xl">

<h2 className="text-xl font-semibold mb-2">Facility Details</h2>
<p className="text-gray-700"><strong>Facility Code: </strong>{facility.message.facility_code}</p>
<hr className="my-2"/>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>ID:</strong>{facility.message.id}</p>
<p className="text-gray-700"><strong>Registration Number:</strong> {facility.message.registration_number}</p>
<p className="text-gray-700"><strong>Regulator:</strong> {facility.message.regulator}</p>
<p className="text-gray-700"><strong>Facility Code:</strong> {facility.message.facility_code} </p>
<p className="text-gray-700"><strong>Facility Level:</strong> {facility.message.facility_level}</p>
<p className="text-gray-700"><strong>Facility Type:</strong> {facility.message.facility_type}</p>
<p className="text-gray-700"><strong>Facility Owner:</strong> {facility.message.owner}</p>
<p className="text-gray-700"><strong>Facility Category:</strong> {facility.message.county}</p>
<p className="text-gray-700"><strong>County:</strong> {facility.message.county}</p>
<p className="text-gray-700"><strong>Sub County:</strong> {facility.message.sub_county}</p>

<p className="text-gray-700"><strong>Ward:</strong>{facility.message.ward}</p>
<p className="text-gray-700"><strong>Current License Expiry Date: </strong>{facility.message.current_license_expiry_date}</p>

{facility.message.approved===1?
(<p className=""><strong>Active: </strong> Yes</p>):
facility.message.approved===0?
(<p className=""><strong>Active: </strong> No</p>):""}


{facility.message.operational_status==='Closed'?
(<p className="text-red-500 font-semibold">Operational Status: {facility.message.operational_status}</p>):
facility.message.operational_status==='Active'?
(<p className="text-blue-400 font-semibold">Operational Status: {facility.message.operational_status}</p>):""}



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

export default FacilityModal;
