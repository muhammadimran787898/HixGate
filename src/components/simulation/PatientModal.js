import { Pen } from "lucide-react";
import { useState } from "react";
import clients from "../../mockapi/crclient.json"
const PatientModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("national_id"); // Default to ID search
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [disableInput, setDisableInput] = useState(true);
  const [filteredSearch, setFilteredSearch] = useState([]);

  // const users = [
  //   { id: 33567890, passport: "ED4GFLDJ23", name: "John Doe", cr12: "WE784#7579", postcode: "80100", address: "Mombasa" },
  //   { id: 33557870, passport: "", name: "Fatma Abdalla", cr12: "BE374#7973", postcode: "80300", address: "Nairobi" },
  //   { id: 23908890, passport: "KPK4GFH126", name: "Jane Mombali", cr12: "JE984#7468", postcode: "70400", address: "Kisumu" },
  // ];

  // Function to handle search when button is clicked
  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setFilteredSearch([]);
      setSearchTriggered(false);
    } else {
      setSearchTriggered(true);
  
      // Extract patients from the JSON structure
      const allPatients = clients.flatMap(client => client.message.result);
  
      // Filter patients based on the selected search type
      const filtered = allPatients.filter(patient =>
        patient.identification_type.toLowerCase() === searchType.toLowerCase() &&
        patient.identification_number.toString().toLowerCase() === searchTerm.toLowerCase()
      );
  
      setFilteredSearch(filtered);
      console.log(filteredSearch)
    }
  };
  

  if (!isOpen) return null;

  return (
    <div className="mt-32 px-2 md:mt-28 fixed inset-0   md:pt-14 px-2  flex overflow-y-auto items-center justify-center bg-black bg-opacity-50">
      {/* <div className="bg-white  p-6 rounded-xl shadow-lg w-96 md:w-[1000px]"> */}
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 md:w-[1000px] max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">CR Client Search</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            ✕
          </button>
        </div>

        <div className="my-3 ">
        <h4 className="font-bold">Sample IDs for testing</h4>
        <ul>
        <li>- <strong>National ID: </strong>3478399 </li>
        <li>- <strong>Temporary ID:  </strong>TMP-2025-00129 </li>
        <li>- <strong>Passport Number:  </strong>PN-KE-183434  </li>
        <li>- <strong>Birth Certificate:  </strong>BC078234620  </li>
        <li>- <strong>KRA Pin:  </strong> A123456789B </li>
        <li>- <strong>Mandate Number:  </strong> MND-KCB-20250409-83927 </li>
        <li>- <strong>Alien ID:  </strong> TMP-2022-02149 </li>

        </ul>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-2">
          <select
            className="w-full md:w-48 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
          >
            <option value="national_id">National ID</option>
            <option value="Passport">Passport Number</option>
            <option value="temporary_id">Temporary ID</option>
            <option value="kra_pin">KRA Pin</option>
            <option value="birth_certificate">Birth Certificate</option>
            <option value="alien_id">Alien ID</option>
            <option value="mandate_number">Mandate Number</option>
          </select>
          <input
            type="text"
            placeholder={`Search by ${searchType === "National ID" ? "National ID" :searchType === "Passport"? "Passport Number":searchType === "temporary_id"?"Temporary Id":"Birth Certificate"}...`}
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
                <div key={user.id} className="m-2 bg-gray-100 py-3 px-2 rounded-md border border-slate-200">
                  <div className="flex">
                    <h1>{user.name}</h1>
                  </div>
                  <button
                    onClick={() => setDisableInput((prev) => !prev)}
                    className="bg-indigo-400 flex items-center px-2 py-1 hover:bg-slate-800 text-white rounded-md font-semibold"
                  >
                    Edit <Pen className="h-4" />
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2 mt-3">

                  <div>
                      <label><strong>Title</strong></label>
                      {!disableInput && <label className="font-bold text-green-500"> *</label>}
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.title} disabled={disableInput} />
                    </div>

                     <div>
                      <label><strong>Middle Name</strong></label>
                      {!disableInput && <label className="font-bold text-green-500"> *</label>}
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.middle_name} disabled={disableInput} />
                    </div>

                    <div>
                      <label><strong>Identification Type</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.identification_type} disabled />
                    </div>

                    <div>
                      <label><strong>Identification number</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.identification_number} disabled />
                    </div>

                    <div>
                      <label><strong>Place of Birth</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.place_of_birth} disabled />
                    </div>

                    <div>
                      <label><strong>Citizenship</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.citizenship} disabled />
                    </div>

                    <div>
                      <label><strong>Employment Type</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.employment_type} disabled />
                    </div> 


                    <div>
                      <label><strong>Prefered primary care</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.preferred_primary_care_network} disabled />
                    </div> 


                    <div>
                      <label><strong>KRA Pin</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.kra_pin} disabled />
                    </div> 


                    <div>
                      <label><strong>Person With Disability</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.person_with_disability===1 ? "Yes":"No"} disabled />
                    </div> 

                    <div>
                      <label><strong>Is Alive</strong></label>
                      <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.is_alive===1 ? "Yes":"No"} disabled />
                    </div> 

                    
             
  <div>
    <label><strong>Deceased Datetime</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.deceased_datetime || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Biometrics Verified</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.biometrics_verified || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Biometrics Score</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.biometrics_score || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Country</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.country || "N/A"} disabled />
  </div>
  <div>
    <label><strong>County</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.county || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Sub County</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.sub_county || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Ward</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.ward || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Village/Estate</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.village_estate || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Building/House No</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.building_house_no || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Latitude</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.latitude || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Longitude</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.longitude || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Province/State/Country</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.province_state_country || "N/A"} disabled />
  </div>
  <div>
    <label><strong>ZIP Code</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.zip_code || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Identification Residence</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.identification_residence || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Employer Name</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.employer_name || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Employer PIN</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.employer_pin || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Disability Category</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.disability_category || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Disability Subcategory</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.disability_subcategory || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Disability Cause</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.disability_cause || "N/A"} disabled />
  </div>
  <div>
    <label><strong>In Lawful Custody</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.in_lawful_custody || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Admission Remand Number</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.admission_remand_number || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Gross Income</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.gross_income || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Gross Income Currency</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.gross_income_currency || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Postal Address</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.postal_address || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Estimated Contribution</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.estimated_contribution || "N/A"} disabled />
  </div>
  <div>
    <label><strong>City</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.city || "N/A"} disabled />
  </div>
  <div>
    <label><strong>ID Serial</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.id_serial || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Learning Institution Code</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.learning_institution_code || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Learning Institution Name</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.learning_institution_name || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Grade Level</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.grade_level || "N/A"} disabled />
  </div>
  <div>
    <label><strong>Is Agent</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.is_agent===1 ? "Yes":"No"}  disabled />
  </div>
  <div>
    <label><strong>Agent ID</strong></label>
    <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={user.agent_id || "N/A"} disabled />
  </div>
  </div>








               
                  <hr className="my-2"/>
                  <p className="underline font-bold">Other Identifications</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-1 mt-2">
                   {user.other_identifications.map(i=>(
                  <div>
                  <label><strong>{i.identification_type}</strong></label>
                  <input type="text" className="w-72 border border-slate-200 rounded-md p-1" value={i.identification_number} disabled={disableInput} />
                  </div> 
                   ))

                   } 

                  </div>


{/* Dependants */}
<div className="overflow-x-auto rounded border border-gray-300 shadow-sm">
                    <h4 className="m-2 font-bold text-2xl">Dependants</h4>
  <table className="min-w-full divide-y-2 divide-gray-200">
    <thead className="ltr:text-left rtl:text-right">
      <tr className="*:font-medium *:text-gray-900">
        <th className="px-3 py-2 whitespace-nowrap">Name</th>
        <th className="px-3 py-2 whitespace-nowrap">Relation</th>
        <th className="px-3 py-2 whitespace-nowrap">Identification Type</th>
        <th className="px-3 py-2 whitespace-nowrap">ID Number</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-gray-200">

{user.dependants.map(dep=>(

<tr key={dep.name} className="*:text-gray-900 *:first:font-medium">
<td className="px-3 py-2 whitespace-nowrap">{dep.name}</td>
<td className="px-3 py-2 whitespace-nowrap">{dep.relation}</td>
<td className="px-3 py-2 whitespace-nowrap">{dep.identification_type}</td>
<td className="px-3 py-2 whitespace-nowrap">{dep.identification_number}</td>
</tr>
))}
    

  
    </tbody>
  </table>
</div>

                  <div className="px-2">
                    <button
                      onClick={() => setDisableInput((prev) => !prev)}
                      className={`bg-slate-900 p-2 w-32 md:w-72 hover:bg-slate-700 rounded-md font-semibold text-white ${
                        disableInput ? "hidden" : ""
                      }`}
                    >
                      Save
                    </button>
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
};

export default PatientModal;
