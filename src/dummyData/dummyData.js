const cardsData = [
  {
    organization: 'Avenue Hospital',
    system_name: 'HMIS-ALL',
    passID: 'AVH076',
    domain: 'Sandbox',
    apiKey: 'h9Xjw93d339',
    apiSecret: '5ijemj932e93',
    createdOn: 'Tue, 9th of Jul 2024 at 21:15:56 pm',
    authorization_type: 'UAT',
    products: ['Medichek', 'PracticeManager'],
    base_url: '',
    validate_url: '',
    callback_url: '',
    package: '',
    public_key: '',
    private_key: '',
  },
  {
    entityName: 'Michelle Hospital',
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
    entityName: 'Michelle Hospital',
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

const appsData = [
  {
    id: 1,
    title: 'Slack Web API',
    views: 1270,
    stars: 65,
    description:
      'Interact with the Slack platform using its HTTP RPC-based Web API for seamless integration.',
    category: 'Communication',
    bgColor: '#ffffff',
    logoUrl: 'https://a.slack-edge.com/80588/marketing/img/icons/icon_slack_hash_colored.png',
  },
  {
    id: 2,
    title: 'GitHub REST API',
    views: 2450,
    stars: 132,
    description:
      'Access GitHub resources and perform various operations on repositories, issues, and more.',
    category: 'Developer Tools',
    bgColor: '#24292e',
    logoUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
  },
  {
    id: 3,
    title: 'Stripe Payments API',
    views: 1890,
    stars: 98,
    description: 'Integrate secure payment processing into your applications with ease.',
    category: 'Finance',
    bgColor: '#6772e5',
    logoUrl: 'https://stripe.com/img/v3/home/twitter.png',
  },
  {
    id: 4,
    title: 'Twilio SMS API',
    views: 1560,
    stars: 76,
    description: 'Send and receive SMS messages programmatically through your applications.',
    category: 'Communication',
    bgColor: '#F22F46',
    logoUrl: 'https://www.twilio.com/assets/icons/twilio-icon-512x512-dca8c6a1919f40a3.png',
  },
  {
    id: 5,
    title: 'OpenWeatherMap API',
    views: 2100,
    stars: 88,
    description:
      'Access current weather data, forecasts, and historical data for any location worldwide.',
    category: 'Website',
    bgColor: '#EB6E4B',
    logoUrl:
      'https://openweathermap.org/themes/openweathermap/assets/vendor/owm/img/icons/logo_60x60.png',
  },
]

const appCategories = [
  'All',
  'Accounting',
  'Analytics',
  'Business',
  'Communication',
  'Customer Relations',
  'Developer Tools',
  'E-Commerce',
  'Extension',
  'Featured',
  'Frappe CRM (Integration)',
  'Healthcare',
  'Human Resources',
  'Integrations',
  'Localization',
  'Marketing',
  'Mobile',
  'Non-Profit',
  'Productivity',
  'Retail',
  'Storage',
  'Support',
  'Themes',
  'Utilities',
  'Website',
]

const applicationOptions = [
  {
    label: 'Standard',
    options: [
      { value: 'Client Registry', label: 'Client Registry' },
      { value: 'Social Health Registry', label: 'Social Health Registry' },
      { value: 'Health Workers Registry', label: 'Health Workers Registry' },
      { value: 'Health Fund Registry', label: 'Health Fund Registry' },
      { value: 'Transaction Something', label: 'Transaction Something' },
    ],
  },
  {
    label: 'Advanced',
    options: [{ value: 'Clinical Decision Support', label: 'Clinical Decision Support' }],
  },
]

const defaultAppOptions = applicationOptions[0].options

export {
  applicationOptions,
  defaultAppOptions,
  cardsData,
  appCategories,
  industries,
  facilityData,
  appsData,
}
