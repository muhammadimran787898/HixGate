const cardsData = [
  {
    entityName: 'Avenue Hospital',
    system: 'HMIS-ALL',
    passID: 'AVH076',
    domain: 'Sandbox',
    apiKey: 'h9Xjw93d339',
    apiSecret: '5ijemj932e93',
    createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
    class: 'UAT',
    authType: 'UAT',
    products: ['Medichek', 'PracticeManager'],
  },
  {
    entityName: 'Avenue Hospital',
    system: 'HMIS-0',
    passID: 'AKH0190',
    domain: 'Sandbox',
    apiKey: '9a3i239jd3',
    apiSecret: 'k0q23jdfi3',
    createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
    class: 'PROD',
    authType: 'Production',
    products: ['Bulk', 'Medichek', 'PracticeManager'],
  },
  {
    entityName: 'Avenue Hospital',
    system: 'HMIS-1',
    subEntities: ['AvenueGigiri', 'AvenueKaren'],
    passID: 'AKH0190',
    domain: 'Sandbox',
    apiKey: '9a3i239jd3',
    apiSecret: 'k0q23jdfi3',
    createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
    class: 'PROD',
    authType: 'Production',
    products: ['Bulk', 'Medichek', 'PracticeManager'],
  },
  {
    entityName: 'Nairobi Hospital',
    system: 'HMIS-2',
    subEntities: ['AvenueGigiri', 'AvenueKaren'],
    passID: 'AKH0190',
    domain: 'Sandbox',
    apiKey: '9a3i239jd3',
    apiSecret: 'k0q23jdfi3',
    createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
    class: 'PROD',
    authType: 'Production',
    products: ['Bulk', 'Medichek', 'PracticeManager'],
  },
  // Add more card data as needed
]

const industries = [
  {
    name: 'Public Healthcare Facility',
    description: 'Facilities providing healthcare services to the public',
  },
  {
    name: 'Private Healthcare Facility',
    description: 'Privately-owned healthcare facilities offering medical services',
  },
  {
    name: 'Health Informatics',
    description: 'Field focused on the management and analysis of health information',
  },
  {
    name: 'Data Analytics or Research',
    description: 'Analyzing health data and conducting research for insights',
  },
  {
    name: 'Non Governmental Organization(NGO)',
    description: 'Organizations working in healthcare without government control',
  },
  {
    name: 'Government Parastatal or Department',
    description: 'Government-affiliated organizations involved in healthcare',
  },
  {
    name: 'HealthTech or MedTech',
    description: 'Companies developing technology solutions for healthcare',
  },
]
const facilityData = {
  name: 'Nairobi Hospital',
  facility_name: 'Nairobi Hospital',
  industry: 'Data Analytics or Research',
  parent_location: 'Ministry of Health',
  is_group: 1,
  root_parent: 'Ministry of Health',
  facility_code: '14507',
  facility_registration_number: '0000000001',
  facility_owner: 'FREDRICK MAINA',
  facility_owner_id_number: '1234567',
  kra_pin: 'A001234567BN',
  insprintWalletId: '0002340349',
  telephone_no: '+254710468897',
  official_email: 'email@gmail.com',
  physical_address: 'Ngong Road, Opposite KMTC - KNH CAMPUS',
  county: 'NAIROBI',
  sub_county: 'KILELELSHWA',
}

export { cardsData, industries, facilityData }
