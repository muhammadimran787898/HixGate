import React, { useState } from 'react';

const S3FileDownloader = ({ apiDocumentationUrl, fileName }) => {
  const [error, setError] = useState(null);

  const handleDownload = async () => {
    try {
      // First, try with 'no-cors' mode
      const response = await fetch(apiDocumentationUrl, { mode: 'no-cors' });
      console.log(response);

      // If 'no-cors' succeeds, the response will be opaque. 
      // We can't access its content directly, but we can still trigger a download.
      if (response.type === 'opaque') {
        const link = document.createElement('a');
        link.href = apiDocumentationUrl;
        link.download = fileName || 'download';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }

      // If 'no-cors' didn't result in an opaque response, proceed with normal fetch
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      setError('Download failed due to CORS policy. Please contact the administrator.');
    }
  };

  return (
    <div>
      <button
        onClick={handleDownload}
        className="rounded-full px-4 me-4 py-2 text-white bg-[#176bb1]"
      >
        Download Postman Collection
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default S3FileDownloader;