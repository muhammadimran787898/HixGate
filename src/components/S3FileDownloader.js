import React, { useState } from 'react';

const S3FileDownloader = ({ apiDocumentationUrl, fileName }) => {
  const [error, setError] = useState(null);

  const handleDownload = async () => {
    try {
      // Fetch the file
      const response = await fetch(apiDocumentationUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Get the blob from the response
      const blob = await response.blob();

      // Create a new blob with a modified mime type
      const newBlob = new Blob([blob], { type: 'application/octet-stream' });

      // Create a link element
      const link = document.createElement('a');

      // Set the download attribute with the desired file name
      link.download = fileName || 'download';

      // Create a URL for our modified blob
      const url = window.URL.createObjectURL(newBlob);

      // Set the href to the URL
      link.href = url;

      // Append the link to the body
      document.body.appendChild(link);

      // Programmatically click the link to trigger the download
      link.click();

      // Remove the link from the document
      document.body.removeChild(link);

      // Revoke the URL to free up memory
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Download failed:', error);
      setError(`Download failed: ${error.message}`);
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