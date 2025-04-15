import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilDescription,
  cilSpreadsheet,
  cilApps,
  cilContact,
  cilShieldAlt,
  cilChart,
  cilCheck,
  cilBook,
  cilCode,
} from '@coreui/icons'

import { HelpCircle, Headphones } from 'lucide-react'
import { CNavGroup, CNavItem, CNavTitle, CNavLink } from '@coreui/react'
import StyledNavItem from './components/StyledNavItem'
import ScrollLink from './components/Documentation/ScrollLink'
const iconStyles = {
  color: '#176BB1',
}

const listItemStyles = {
  listStyleType: 'none',
  paddingLeft: '1rem',
  marginLeft: '0',
  fontSize: '0.9rem',
}

const _nav = [
  {
    component: CNavTitle,
    name: 'Admin Tools',
  },
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/control-tower',
    icon: <CIcon icon={cilChart} customClassName="nav-icon" style={iconStyles} />,
  },
  {
    component: CNavItem,
    name: 'Facilities',
    to: '/facility-onboarding',
    icon: <CIcon icon={cilSpreadsheet} customClassName="nav-icon" style={iconStyles} />,
  },
  // {
  //   component: CNavItem,
  //   name: 'Certification',
  //   to: '/certification',
  //   icon: <CIcon icon={cilCheck} customClassName="nav-icon" style={iconStyles} />,
  // },
  {
    component: CNavItem,
    name: 'Credentials',
    to: '/boarding-pass',
    icon: <CIcon icon={cilShieldAlt} customClassName="nav-icon" style={iconStyles} />,
  },
  {
    component: CNavGroup,
    name: 'Resources',
    icon: <CIcon icon={cilBook} customClassName="nav-icon" style={iconStyles} />,
    // defaultOpen: true,
    items: [
      {
        component: CNavItem,
        name: 'Overview',
        to: '/docs/overview',
      },
      {
        component: CNavItem,
        name: 'Getting Started',
        to: '/docs/getting-started',
      },
      {
        component: CNavItem,
        name: 'Integration Guide',
        to: '/docs/product-documentation',
      },
      {
        component: CNavItem,
        name: 'API Explorer',
        to: '/docs/swagger',
      },
      // {
      //   component: CNavItem,
      //   name: 'Simulation',
      //   to: '/docs/simulation',
      // },
      
      // {
      //   component: CNavItem,
      //   name: 'Explore APIs',
      //   to: '/docs/apidog',
      // },
     
    ],
  },
  // {
  //   component: CNavGroup,
  //   name: 'API Reference',
  //   icon: <CIcon icon={cilCode} customClassName="nav-icon" style={iconStyles} />,
  //   items: [
  //     {
  //       component: CNavItem,
  //       name: 'Patient',
  //       to: '/docs/api#patient-resource',
  //     },
  //     {
  //       component: CNavItem,
  //       name: 'Practitioner',
  //       to: '/docs/api/#practitioner-resource',
  //     },
  //     {
  //       component: CNavItem,
  //       name: 'Facility',
  //       to: '/docs/api/#facility-resource',
  //     },
  //     {
  //       component: CNavItem,
  //       name: 'Claims Integration',
  //       to: '/docs/api/#claims-resource',
  //     },
  //     {
  //       component: CNavItem,
  //       name: 'Shared Health Record',
  //       to: '/docs/api/#shr-resource',
  //     },

  //     {
  //       component: CNavItem,
  //       name: 'Terminology',
  //       to: '/docs/api#terminology',
  //     },
  //   ],
  // },
  // {
  //   component: CNavItem,
  //   name: 'Apps',
  //   to: '/hangar',
  //   icon: <CIcon icon={cilApps} customClassName="nav-icon" style={iconStyles} />,
  // },
  {
    component: CNavTitle,
    name: 'User Management',
  },
  {
    component: CNavItem,
    name: 'FAQs',
    to: '/faqs',
    icon: <CIcon icon={cilDescription} customClassName="nav-icon" style={iconStyles} />,
  },
  {
    component: CNavItem,
    name: 'Support',
    to: '/support',
    icon: <CIcon icon={cilContact} customClassName="nav-icon" style={iconStyles} />,
  },
]

const _navigation = [
  {
    name: 'Dashboard',
    to: '/control-tower',
    active: true,
  },
  {
    name: 'Facilities',
    to: '/facility-onboarding',
  },
  {
    name: 'Credentials',
    to: '/boarding-pass',
  },
  {
    name: 'Support',
    to: '/support',
    disabled: true, // This will be handled separately
  },
]

export const Sidebar = () => {
  return (
    <ul className="nav flex-column">
      {_navigation.map((item, index) => (
        <li key={index} className="nav-item">
          <a
            className={`nav-link ${item.active ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
            href={item.to}
            aria-disabled={item.disabled}
          >
            {item.name}
          </a>
        </li>
      ))}
    </ul>
  )
}
export default _nav

// {
//   component: CNavItem,
//   name: 'Certified Systems',
//   to: '/certified-systems',
//   icon: <CIcon icon={cilCheck} customClassName="nav-icon" style={iconStyles} />,
// },
