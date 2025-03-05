import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilDescription,
  cilSpreadsheet,
  cilApps,
  cilSettings,
  cilContact,
  cilShieldAlt,
  cilChart,
  cilCheck,
  cilBook,
} from '@coreui/icons'
import { HelpCircle, Headphones } from 'lucide-react'
import { CNavGroup, CNavItem, CNavTitle , CNavLink} from '@coreui/react'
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
  {
    component: CNavItem,
    name: 'Credentials',
    to: '/boarding-pass',
    icon: <CIcon icon={cilShieldAlt} customClassName="nav-icon" style={iconStyles} />,
  },
  // {
  //   component: CNavItem,
  //   name: 'Certified Systems',
  //   to: '/certified-systems',
  //   icon: <CIcon icon={cilCheck} customClassName="nav-icon" style={iconStyles} />,
  // },

  {
    component: CNavGroup,
    name: 'API Documentation',
    icon: <CIcon icon={cilBook} customClassName="nav-icon" style={iconStyles} />,
    items: [
      {
        component: CNavItem,
        name: 'Overview',
        to: '/docs/overview',
        style: listItemStyles,
      },
      {
        component: CNavItem,
        name: 'API Explorer',
        to: '/docs/swagger',
        style: listItemStyles,
      },
      {
        component: CNavGroup,
        name: 'API Reference',
        items: [
          {
            component: CNavItem,
            name: 'Authentication',
            // customComponent: <ScrollLink to="/docs#authentication" className="nav-link">Introduction</ScrollLink>,
            to: '/docs/api#authentication',
            // style: listItemStyles,
          },
          {
            component: CNavItem,
            name: 'Patient Data',
            // customComponent: <ScrollLink to="/docs#atient-resources" className="nav-link">Introduction</ScrollLink>,
            to: '/docs/api#patient-resources',
            // style: listItemStyles,
          },
          {
            component: CNavItem,
            name: 'FHIR Resources',
            to: '/docs/api/fhir',
            // style: listItemStyles,
          },
          {
            component: CNavItem,
            name: 'Shared Health Record',
            to: '/docs/api/shr',
            // style: listItemStyles,
          },
          {
            component: CNavItem,
            name: 'Claims Integration',
            to: '/docs/api/claims',
            // style: listItemStyles,
          },
          {
            component: CNavItem,
            name: 'Notifications',
            to: '/docs/api/notifications',
            // style: listItemStyles,
          }
        ]
      }
    ]
  },
  {
    component: CNavItem,
    name: 'Apps',
    to: '/hangar',
    icon: <CIcon icon={cilApps} customClassName="nav-icon" style={iconStyles} />,
  },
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

export default _nav

// {
//   component: CNavItem,
//   name: 'CASTLE ADMIN',
//   to: '/dashboard',
//   // icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
//   // badge: {
//   //   color: 'info',
//   //   text: 'NEW',
//   // },
// },

// // --------- ADMIN TOOLS  ---------------

// {
//   component: CNavItem,
//   name: 'Home',
//   to: '/control-tower',
//   icon: <CIcon icon={cilHome} customClassName="nav-icon" />,
// },
