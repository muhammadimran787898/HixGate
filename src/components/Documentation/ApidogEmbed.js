import React from 'react'
import { useFetchCastleSettings } from '@src/hooks/useApiHooks'

const ApidogEmbed = () => {
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()
//   console.log(settings)

  const apidogLink = settings.apidog_link || "https://www.apidog.com/apidoc/shared-e4b53c35-99da-4941-bf04-dd25647defa0/api-13847589"

  return (
    <div className="api-documentation-container">
      <iframe
        src={apidogLink}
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

export default ApidogEmbed
