import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { CSpinner } from '@coreui/react'

import ProductDocumentation from '@src/components/Documentation/ProductDocumentation'
import { useProductDocumentation } from '@src/hooks/useDocumentation'

const ProductDocumentationPage = () => {
  const { documentation, isLoading, error } = useProductDocumentation()
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch({ type: 'set', sidebarShow: false })

    return () => {
      dispatch({ type: 'set', sidebarShow: true })
    }
  }, [dispatch])

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <CSpinner color="primary" variant="grow" />
        <span className="ms-2">Loading documentation...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4">
        Failed to load documentation. Please try again later.
      </div>
    )
  }

  if (!documentation || documentation.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="alert alert-info">No documentation found.</div>
      </div>
    )
  }

  return <ProductDocumentation documentation={documentation} />
}

export default ProductDocumentationPage
