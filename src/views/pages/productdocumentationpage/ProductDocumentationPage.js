import React from 'react'
import ProductDocumentation from '@src/components/Documentation/ProductDocumentation'
import { useProductDocumentation } from '@src/hooks/useDocumentation'

const ProductDocumentationPage = () => {
  const { documentation, isLoading, error } = useProductDocumentation()
  console.log(documentation, 'documentation')
  return <ProductDocumentation />
}

export default ProductDocumentationPage
