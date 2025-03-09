import React, { useState, useEffect } from 'react'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'
import { ENDPOINTS } from '@src/api/apiConfig'

const WikiDocsEmbed = () => {
  const { settings } = useFetchCastleSettings()
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [loadAttempted, setLoadAttempted] = useState(false)

  const apidogLink =
    settings.wikidocsdog_link || 'https://afyalink.dha.go.ke/wiki/product-documentation-overview'

  const apidogProxyLink1 = `${ENDPOINTS.AFYALINK_WIKI_URL}/product-documentation-overview`
  const apidogProxyLink = `http://localhost:3001/api/afyalink-wiki`
  console.log(apidogProxyLink)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!iframeLoaded) {
        setLoadAttempted(true)
      }
    }, 3000) // Give iframe 3 seconds to load

    return () => clearTimeout(timer)
  }, [iframeLoaded])

  return (
    <div className="api-documentation-container">
      {loadAttempted && !iframeLoaded ? (
        <div className="iframe-error-message">
          <h3>Unable to embed documentation</h3>
          <p>
            Due to security restrictions, we cannot embed the documentation directly. Please{' '}
            <a href={apidogLink} target="_blank" rel="noopener noreferrer">
              access it directly in a new tab
            </a>
            .
          </p>
        </div>
      ) : (
        <iframe
          src={apidogProxyLink}
          title="API Documentation"
          width="100%"
          height="800px"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setIframeLoaded(true)}
        />
      )}
    </div>
  )
}

export default WikiDocsEmbed
