import React from 'react';
import { CNavItem,CNavGroup } from '@coreui/react';
import CIcon from '@coreui/icons-react'
import {
    cilBook,
  } from '@coreui/icons'
// Custom styled nav item component
const StyledNavItem = (props) => {
  return (
    <CNavItem
      {...props}
      className={`styled-nav-item ${props.className || ''}`}
    />
  );
};

const iconStyles = {
    color: '#176BB1',
  }

export default StyledNavItem

// Use CSS to style it
const styles = `
.styled-nav-item {
  list-style-type: none !important;
  padding-left: 0 !important;
}

.styled-nav-item a {
  display: block;
  padding: 0.5rem 1rem;
  color: #495057;
  text-decoration: none;
  border-left: 3px solid transparent;
  transition: all 0.2s ease;
}

.styled-nav-item a:hover, 
.styled-nav-item a.active {
  color: #3c91e6;
  background-color: rgba(60, 145, 230, 0.1);
  border-left-color: #3c91e6;
}
`;

// Then use it in your nav configuration
const _nav = [
  {
    component: CNavGroup,
    name: 'API Documentation',
    icon: <CIcon icon={cilBook} customClassName="nav-icon" style={iconStyles} />,
    items: [
      {
        component: StyledNavItem,  // Use your custom component instead of CNavItem
        name: 'Overview',
        to: '/docs#introduction',
      },
      // Other items...
    ]
  }
];

// Don't forget to add the styles to your component
// You can add this to your component that renders the sidebar
const Sidebar = () => {
  return (
    <>
      <style>{styles}</style>
      {/* Sidebar content */}
    </>
  );
};