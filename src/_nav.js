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
} from '@coreui/icons'
import { HelpCircle, Headphones } from 'lucide-react'
import { CNavItem, CNavTitle } from '@coreui/react'

const iconStyles = {
  color: '#176BB1',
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
    component: CNavItem,
    name: 'API Documentation',
    to: '/docs',
    icon: <CIcon icon={cilDescription} customClassName="nav-icon" style={iconStyles} />,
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
  // {
  //   component: CNavItem,
  //   name: 'Profile',
  //   to: '/profile',
  //   icon: <CIcon icon={cilContact} customClassName="nav-icon" style={iconStyles} />,
  // },

  // // --------- USER MANAGEMENT ---------------
  // {
  //   component: CNavTitle,
  //   name: 'User Management',
  // },

  // {
  //   component: CNavItem,
  //   name: 'Settings',
  //   to: '/settings',
  //   icon: <CIcon icon={cilSettings} customClassName="nav-icon" style={iconStyles} />,
  // },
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
