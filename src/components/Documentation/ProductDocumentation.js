import React, { useState, useEffect } from 'react'
import { CSidebar, CSidebarBrand, CSidebarNav, CNavItem, CNavGroup } from '@coreui/react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

const ProductDocumentation = ({ documentation }) => {
  const [activeDoc, setActiveDoc] = useState(null)
  const [expandedCategories, setExpandedCategories] = useState({})

  // 1. Get all unique categories
  const categories = [...new Set(documentation?.map((doc) => doc.custom_category) || [])]

  // 2. Group documents by category
  const docsByCategory =
    documentation?.reduce((acc, doc) => {
      const category = doc.custom_category
      if (!acc[category]) acc[category] = []
      acc[category].push(doc)
      return acc
    }, {}) || {}

  // 3. Set first document as active by default
  useEffect(() => {
    if (documentation && documentation.length > 0 && !activeDoc) {
      setActiveDoc(documentation[0])
      setExpandedCategories({ [documentation[0].custom_category]: true })
    }
  }, [documentation])

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  if (!documentation || documentation.length === 0) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <div style={{ flexGrow: 1, padding: '16px' }}>
          <div className="alert alert-info">No documentation available</div>
        </div>
      </div>
    )
  }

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

        <CSidebarNav style={{ padding: '8px 0' }}>
          {categories.map((category) => (
            <CNavGroup
              key={category}
              toggler={category}
              visible={expandedCategories[category]}
              onClick={() => toggleCategory(category)}
            >
              {docsByCategory[category]?.map((doc) => (
                <CNavItem key={doc.name} style={{ margin: 0 }}>
                  <div
                    style={{
                      padding: '8px 16px 8px 32px',
                      cursor: 'pointer',
                      color: activeDoc?.name === doc.name ? '#333' : '#333',
                      backgroundColor: activeDoc?.name === doc.name ? '#e9ecef' : 'transparent',
                      fontWeight: activeDoc?.name === doc.name ? '600' : '500',
                      transition: 'all 0.2s ease',
                    }}
                    onClick={() => setActiveDoc(doc)}
                  >
                    {doc.title}
                  </div>
                </CNavItem>
              ))}
            </CNavGroup>
          ))}
        </CSidebarNav>
      </CSidebar>

      {/* Main Content Area */}
      <div
        style={{
          flexGrow: 1,
          marginLeft: '25px',
          padding: '24px',
          maxWidth: '900px',
        }}
      >
        {activeDoc ? (
          <div>
            <h1 style={{ marginBottom: '24px', fontSize: '16px', fontWeight: 600 }}>
              {activeDoc.title}
            </h1>
            <div
              style={{
                backgroundColor: 'white',
                padding: '24px',
                borderRadius: '4px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}
            >
              <Markdown
                rehypePlugins={[rehypeRaw]}
                remarkPlugins={[remarkGfm]}
                children={activeDoc.content}
              />
            </div>
          </div>
        ) : (
          <div>Select a documentation item</div>
        )}
      </div>
    </div>
  )
}

export default ProductDocumentation
