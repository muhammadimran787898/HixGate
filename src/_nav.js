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
} from '@coreui/icons'
import { CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavTitle,
    name: 'Admin Tools',
  },
  {
    component: CNavItem,
    name: 'Control Tower',
    to: '/control-tower',
    icon: <CIcon icon={cilChart} customClassName="nav-icon" style={{ fill: '#176BB1' }} />,
  },

  {
    component: CNavItem,
    name: 'Check-In',
    to: '/boarding-pass-applications',
    icon: <CIcon icon={cilSpreadsheet} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Boarding Passes',
    to: '/boarding-pass',
    icon: <CIcon icon={cilShieldAlt} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Docs',
    to: '/docs',
    icon: <CIcon icon={cilDescription} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Hangar',
    to: '/hangar',
    icon: <CIcon icon={cilApps} customClassName="nav-icon" />,
  },

  // --------- USER MANAGEMENT ---------------
  {
    component: CNavTitle,
    name: 'User Management',
  },
  {
    component: CNavItem,
    name: 'Profile',
    to: '/profile',
    icon: <CIcon icon={cilContact} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Settings',
    to: '/settings',
    icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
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
