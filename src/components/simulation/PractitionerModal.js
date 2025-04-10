import React,{useState} from 'react';
import practitioners from "../../mockapi/practitioners.json"
const PractitionerModal = ({ isOpen, onClose }) => {

  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("registration_id"); // Default to ID search
  const [searchTriggered, setSearchTriggered] = useState(false);

  const [filteredSearch, setFilteredSearch] = useState([]);





// const handleSearch = () => {
//   if (searchTerm.trim() === "") {
//     setFilteredSearch([]);
//     setSearchTriggered(false);
//   } else {
//     setSearchTriggered(true);
//     const results = practitioners.filter(
//       (user) =>
//         searchType===1?user.message.identifiers &&
//       user.message.identifiers['identification_type']==='National ID' && user.message.identifiers['identification_number']===searchTerm:
//         user.message &&
//         user.message.membership &&
//         user.message.membership[searchType] &&
//         user.message.membership[searchType]
//           .toString()
//           .toLowerCase()===searchTerm.toLowerCase()
//    );
//     setFilteredSearch(results);
//   }
// };


const handleSearch = () => {
  if (searchTerm.trim() === "") {
    setFilteredSearch([]);
    setSearchTriggered(false);
  } else {
    setSearchTriggered(true);
    
    const results = practitioners.filter((user) => {
      const identifiers = user.message?.identifiers;
      const membership = user.message?.membership;

      // Case 1: Search by National ID
      if (searchType === "national_id") {
        return (
          identifiers &&
          identifiers.identification_type?.toLowerCase() === "national id" &&
          identifiers.identification_number?.toLowerCase() === searchTerm.toLowerCase()
        );
      }

      // Case 2: Search by other fields like registration_id
      return (
        membership &&
        membership[searchType] &&
        membership[searchType].toString().toLowerCase() === searchTerm.toLowerCase()
      );
    });

    setFilteredSearch(results);
    console.log(filteredSearch)
  }
};
  

  if (!isOpen) return null;      
            
return (
  <div className="mt-32 px-2 md:mt-28 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
  {/* <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px]"> */}
  <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
    {/* Header */}
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-semibold">Practitioner Search</h2>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
        ✕
      </button>
    </div>

    <div className="my-3 ">
            <h4 className="font-bold">Sample IDs for testing</h4>
            <ul>
              <li>- <strong>Registration ID: </strong> PUID-234567  ,  PUID-152565  ,  PUID-295436  ,  PUID-156239  , PUID-321845  , PUID-143242</li>
              <li>- <strong>National ID:  </strong>  24406777  ,  23456789  , 34567890  , 45678901  , 56789012  , 67890123 </li>

            </ul>
          </div>

    {/* Search Bar */}
    <div className="flex flex-col md:flex-row gap-2">
      <select
        className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={searchType}
        onChange={(e) => setSearchType(e.target.value)}
      >
        <option value="registration_id">Registration ID</option>
        <option value="national_id">National ID</option>
        {/* <option value="passport_number">Passport Number</option> */}
      </select>


      <input
        type="text"
 
        placeholder={`Search by ${searchType === "registration_id" ? "Registration ID" :searchType === "national_id"? "National ID":""}...`}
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
          filteredSearch.map((user) => (



<div key={user.message.membership.registration_number} className="bg-white m-3 p-6 rounded-lg  w-fit shadow-md border border-gray-200 max-w-7xl">

<h2 className="text-xl font-semibold mb-2">Practitioner Details</h2>
<p className="text-gray-700"><strong>ID: </strong>{user.message.membership.registration_number}</p>
<hr className="my-2"/>
<p className="text-gray-700"><strong>Membership</strong></p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Full Name:</strong>{user.message.membership.full_name}</p>
<p className="text-gray-700"><strong>Gender:</strong> {user.message.membership.gender} </p>

<p className="text-gray-700"><strong>Is Active:</strong>{user.message.is_active===1?'Yes':'No'}</p>
<p className="text-gray-700"><strong>Status:</strong> {user.message.membership.full_name} </p>
<p className="text-gray-700"><strong>External Reference ID:</strong>{user.message.membership.external_reference_id}</p>
<p className="text-gray-700"><strong>Licensing Body:</strong>{user.message.membership.licensing_body} </p>
<p className="text-gray-700"><strong>Specialty:</strong>{user.message.membership.specialty}</p>



</div>

<hr className="my-2"/>
<p className="text-gray-700 underline"><strong>Licenses</strong></p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Id:</strong>{user.message.licenses.id}</p>
<p className="text-gray-700"><strong>External Reference ID:</strong>{user.message.licenses.external_reference_id}  </p>
<p className="text-gray-700"><strong>License type:</strong>{user.message.licenses.license_type}   </p>
<p className="text-gray-700"><strong>License Start:</strong>{user.message.licenses.license_start}  </p>
<p className="text-gray-700"><strong>License End:</strong>  {user.message.licenses.license_end}  </p>
</div>


<hr className="my-2"/>
<p className="text-gray-700 underline"><strong>Professional Details</strong></p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Professional cadres:</strong>{user.message.professional_details.license_end}</p>
<p className="text-gray-700"><strong>Practice type:</strong>{user.message.professional_details.license_end}</p>
<p className="text-gray-700"><strong>Discipline:</strong>{user.message.professional_details.discipline_name}</p>
<p className="text-gray-700"><strong>Specialty:</strong>{user.message.professional_details.specialty}</p>
<p className="text-gray-700"><strong>Subspecialty:</strong>{user.message.professional_details.subspecialty}</p>
<p className="text-gray-700"><strong>Educational qualifications:</strong>{user.message.professional_details.educational_qualifications} </p>
</div>


<hr className="my-2"/>
<p className="text-gray-700 underline"><strong>Contacts</strong></p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Phone:</strong>{user.message.contacts.phone}</p>
<p className="text-gray-700"><strong>Email:</strong>{user.message.contacts.email}</p>
<p className="text-gray-700"><strong>Postal Address:</strong>{user.message.contacts.postal_address}</p>

</div>

<hr className="my-2"/>
<p className="text-gray-700 underline"><strong>Identifiers</strong></p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
<p className="text-gray-700"><strong>Identification type:</strong>{user.message.identifiers.identification_type}     </p>
<p className="text-gray-700"><strong>Identification_number:</strong> {user.message.identifiers.identification_number}   </p>
<p className="text-gray-700"><strong>Client registry ID:</strong>{user.message.identifiers.client_registry_id}       </p>
<p className="text-gray-700"><strong>Student Id:</strong> {user.message.identifiers.student_id}</p>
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

export default PractitionerModal;
