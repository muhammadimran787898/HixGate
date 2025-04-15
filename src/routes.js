import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Colors = React.lazy(() => import('./views/theme/colors/Colors'))
const Typography = React.lazy(() => import('./views/theme/typography/Typography'))

// Base
const Accordion = React.lazy(() => import('./views/base/accordion/Accordion'))
const Breadcrumbs = React.lazy(() => import('./views/base/breadcrumbs/Breadcrumbs'))
const Cards = React.lazy(() => import('./views/base/cards/Cards'))
const Carousels = React.lazy(() => import('./views/base/carousels/Carousels'))
const Collapses = React.lazy(() => import('./views/base/collapses/Collapses'))
const ListGroups = React.lazy(() => import('./views/base/list-groups/ListGroups'))
const Navs = React.lazy(() => import('./views/base/navs/Navs'))
const Paginations = React.lazy(() => import('./views/base/paginations/Paginations'))
const Placeholders = React.lazy(() => import('./views/base/placeholders/Placeholders'))
const Popovers = React.lazy(() => import('./views/base/popovers/Popovers'))
const Progress = React.lazy(() => import('./views/base/progress/Progress'))
const Spinners = React.lazy(() => import('./views/base/spinners/Spinners'))
const Tabs = React.lazy(() => import('./views/base/tabs/Tabs'))
const Tables = React.lazy(() => import('./views/base/tables/Tables'))
const Tooltips = React.lazy(() => import('./views/base/tooltips/Tooltips'))

// Buttons
const Buttons = React.lazy(() => import('./views/buttons/buttons/Buttons'))
const ButtonGroups = React.lazy(() => import('./views/buttons/button-groups/ButtonGroups'))
const Dropdowns = React.lazy(() => import('./views/buttons/dropdowns/Dropdowns'))

//Forms
const ChecksRadios = React.lazy(() => import('./views/forms/checks-radios/ChecksRadios'))
const FloatingLabels = React.lazy(() => import('./views/forms/floating-labels/FloatingLabels'))
const FormControl = React.lazy(() => import('./views/forms/form-control/FormControl'))
const InputGroup = React.lazy(() => import('./views/forms/input-group/InputGroup'))
const Layout = React.lazy(() => import('./views/forms/layout/Layout'))
const Range = React.lazy(() => import('./views/forms/range/Range'))
const Select = React.lazy(() => import('./views/forms/select/Select'))
const Validation = React.lazy(() => import('./views/forms/validation/Validation'))
const Charts = React.lazy(() => import('./views/charts/Charts'))

// Icons
const CoreUIIcons = React.lazy(() => import('./views/icons/coreui-icons/CoreUIIcons'))
const Flags = React.lazy(() => import('./views/icons/flags/Flags'))
const Brands = React.lazy(() => import('./views/icons/brands/Brands'))

// Notifications
const Alerts = React.lazy(() => import('./views/notifications/alerts/Alerts'))
const Badges = React.lazy(() => import('./views/notifications/badges/Badges'))
const Modals = React.lazy(() => import('./views/notifications/modals/Modals'))
const Toasts = React.lazy(() => import('./views/notifications/toasts/Toasts'))

// Widgets
const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

// Custom Routes
const Profile = React.lazy(() => import('./views/pages/profile/Profile'))
const BoardingPass = React.lazy(() => import('./views/pages/boardingpass/BoardingPass'))
const BoardingPassDetails = React.lazy(
  () => import('./views/pages/boardingpass/BoardingPassDetailsPage'),
)
const EmptyState = React.lazy(() => import('./components/EmptyState'))
const ControlTower = React.lazy(() => import('./views/pages/controltower/ControlTower'))
const Docs = React.lazy(() => import('./views/pages/docs/Docs'))
const APIDog = React.lazy(() => import('./views/pages/apidogpage/ApidogPage'))
const ProductDocumentation = React.lazy(
  () => import('./views/pages/productdocumentationpage/ProductDocumentationPage'),
)
const APIReference = React.lazy(() => import('./views/pages/apireferencepage/ApiReferencePage'))
const APIOverview = React.lazy(() => import('./views/pages/apioverview/APIOverview'))
const GettingStarted = React.lazy(
  () => import('./views/pages/gettingstartedpage/GettingStartedPage'),
)
const Hangar = React.lazy(() => import('./views/pages/hangar/Hangar'))
const Settings = React.lazy(() => import('./views/pages/settings/Settings'))
const Stepper = React.lazy(
  () => import('./views/pages/organizationRegistrationStepper/OrganizationRegistrationStepper'),
)
const BoardingPassApplications = React.lazy(
  () => import('./views/pages/boardingpassApplication/Boardingpass_applications'),
)
const CertifiedSystems = React.lazy(() => import('./views/pages/certifiedSystems/CertifiedSystems'))
const Certification = React.lazy(() => import('./views/pages/certificationLandingpage/index'))
const ViewCertification = React.lazy(
  () => import('./views/pages/certifiedSystems/ViewCertification'),
)
const Support = React.lazy(() => import('./views/pages/support/Support'))
const SupportTicketDetails = React.lazy(
  () => import('./views/pages/supportTicketDetails/SupportTicketDetails'),
)
const FAQs = React.lazy(() => import('./views/pages/faqs/FAQs'))
const FileUpload = React.lazy(() => import('./views/pages/fileUpload/FileUpload'))

const FacilityDetails = React.lazy(
  () => import('./views/pages/boardingpassApplication/FacilityDetails'),
)

const Simulation = React.lazy(() => import('./views/pages/simulation/Simulation'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/theme', name: 'Theme', element: Colors, exact: true },
  { path: '/theme/colors', name: 'Colors', element: Colors },
  { path: '/theme/typography', name: 'Typography', element: Typography },
  { path: '/base', name: 'Base', element: Cards, exact: true },
  { path: '/base/accordion', name: 'Accordion', element: Accordion },
  { path: '/base/breadcrumbs', name: 'Breadcrumbs', element: Breadcrumbs },
  { path: '/base/cards', name: 'Cards', element: Cards },
  { path: '/base/carousels', name: 'Carousel', element: Carousels },
  { path: '/base/collapses', name: 'Collapse', element: Collapses },
  { path: '/base/list-groups', name: 'List Groups', element: ListGroups },
  { path: '/base/navs', name: 'Navs', element: Navs },
  { path: '/base/paginations', name: 'Paginations', element: Paginations },
  { path: '/base/placeholders', name: 'Placeholders', element: Placeholders },
  { path: '/base/popovers', name: 'Popovers', element: Popovers },
  { path: '/base/progress', name: 'Progress', element: Progress },
  { path: '/base/spinners', name: 'Spinners', element: Spinners },
  { path: '/base/tabs', name: 'Tabs', element: Tabs },
  { path: '/base/tables', name: 'Tables', element: Tables },
  { path: '/base/tooltips', name: 'Tooltips', element: Tooltips },
  { path: '/buttons', name: 'Buttons', element: Buttons, exact: true },
  { path: '/buttons/buttons', name: 'Buttons', element: Buttons },
  { path: '/buttons/dropdowns', name: 'Dropdowns', element: Dropdowns },
  { path: '/buttons/button-groups', name: 'Button Groups', element: ButtonGroups },
  { path: '/charts', name: 'Charts', element: Charts },
  { path: '/forms', name: 'Forms', element: FormControl, exact: true },
  { path: '/forms/form-control', name: 'Form Control', element: FormControl },
  { path: '/forms/select', name: 'Select', element: Select },
  { path: '/forms/checks-radios', name: 'Checks & Radios', element: ChecksRadios },
  { path: '/forms/range', name: 'Range', element: Range },
  { path: '/forms/input-group', name: 'Input Group', element: InputGroup },
  { path: '/forms/floating-labels', name: 'Floating Labels', element: FloatingLabels },
  { path: '/forms/layout', name: 'Layout', element: Layout },
  { path: '/forms/validation', name: 'Validation', element: Validation },
  { path: '/icons', exact: true, name: 'Icons', element: CoreUIIcons },
  { path: '/icons/coreui-icons', name: 'CoreUI Icons', element: CoreUIIcons },
  { path: '/icons/flags', name: 'Flags', element: Flags },
  { path: '/icons/brands', name: 'Brands', element: Brands },
  { path: '/notifications', name: 'Notifications', element: Alerts, exact: true },
  { path: '/notifications/alerts', name: 'Alerts', element: Alerts },
  { path: '/notifications/badges', name: 'Badges', element: Badges },
  { path: '/notifications/modals', name: 'Modals', element: Modals },
  { path: '/notifications/toasts', name: 'Toasts', element: Toasts },
  { path: '/widgets', name: 'Widgets', element: Widgets },

  // ----------------- CUSTOM PATHS -----------------
  { path: '/profile', name: 'Profile', element: Profile },
  { path: '/boarding-pass', name: 'Boarding Pass', element: BoardingPass },
  { path: '/boarding-pass/:id', name: 'Boarding Pass Details', element: BoardingPassDetails },
  { path: '/empty', name: 'empty', element: EmptyState },
  { path: '/control-tower', name: 'Control Tower', element: ControlTower },
  { path: '/hangar', name: 'Hangar', element: Hangar },
  { path: '/docs/swagger', name: 'Swagger', element: Docs },
  { path: '/docs/apidog', name: 'Apidog', element: APIDog },
  { path: '/docs/simulation', name: 'Simulation', element:Simulation},
  {
    path: '/docs/product-documentation',
    name: 'Product Documentation',
    element: ProductDocumentation,
  },
  { path: '/docs/overview', name: 'APIs Overview', element: APIOverview },
  { path: '/docs/getting-started', name: 'Getting Started', element: GettingStarted },
  { path: '/docs/api', name: 'API Reference', element: APIReference },
  { path: '/settings', name: 'Settings', element: Settings },
  { path: '/facility-onboarding', name: 'Applications', element: BoardingPassApplications },
  { path: '/facility/:name', name: 'Applications', element: FacilityDetails },
  { path: '/stepper', name: 'stepper', element: Stepper },
  { path: '/certification-system', name: 'Certification-system', element: CertifiedSystems },
  { path: '/certification', name: 'Certification', element: Certification },
  {
    path: '/certificationDetail/:systemName',
    name: 'Certification Details',
    element: ViewCertification,
  },

  { path: '/support', name: 'Support', element: Support },
  { path: '/support/:id', name: 'Support Ticket Details', element: SupportTicketDetails },
  { path: '/faqs', name: 'FAQs', element: FAQs },
  { path: '/fileupload', name: 'File Upload', element: FileUpload },
]

export default routes
