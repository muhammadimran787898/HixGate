import React from 'react'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'

const ProductDocumentationEmbed = () => {
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()

  const productDoc = 'https://afyalink.dha.go.ke/apidocsdocs/hie-overview'

  return (
    <div className="api-documentation-container">
      <iframe
        src={productDoc}
        title="API Documentation"
        width="100%"
        height="800px"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

export default ProductDocumentationEmbed
