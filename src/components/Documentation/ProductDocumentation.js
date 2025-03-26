import React, { useState } from 'react'
import { CSidebar, CSidebarBrand, CSidebarNav, CNavItem } from '@coreui/react'
import { useProductDocumentation } from '@src/hooks/useDocumentation'

const ProductDocumentation = () => {
  const { documentation, isLoading, error } = useProductDocumentation()
  const [hoveredItem, setHoveredItem] = useState(null)
  const menuItems = [
    { name: 'Home', path: '/home' },
    { name: 'Introduction', path: '/introduction' },
    { name: 'Patient Reference', path: '/patient-reference' },
    { name: 'Facility Reference', path: '/facility-reference' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Documentation Sidebar */}
      <CSidebar
        className="border-end"
        colorScheme="light"
        visible={true}
        style={{
          width: '250px',
          backgroundColor: 'white',
        }}
      >
        <CSidebarBrand style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
          <h5 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Documentation</h5>
        </CSidebarBrand>

        <CSidebarNav style={{ padding: '8px 8px' }}>
          {menuItems.map((item, index) => (
            <CNavItem key={index} style={{ margin: 0 }}>
              <div
                style={{
                  padding: '8px 16px',
                  cursor: 'pointer',
                  color: '#333',
                  backgroundColor: hoveredItem === index ? '#f3f4f7' : 'transparent',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => console.log(`Navigating to ${item.path}`)}
              >
                {item.name}
              </div>
            </CNavItem>
          ))}
        </CSidebarNav>
      </CSidebar>

      {/* Main Content Area */}
      <div style={{ flexGrow: 1, marginLeft: '250px', padding: '16px' }}>
        {/* Your main content goes here */}
      </div>
    </div>
  )
}

export default ProductDocumentation
