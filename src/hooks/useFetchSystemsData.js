import { useState, useEffect } from 'react'

const initialData = {
  system_name: 'Test HMIS System',
  version_number: '1.0.0',
  type_of_application: 'Hospital Management Information System (HMIS)',
  system_type: 'Licensed Software',
  vendor_name: 'Test Vendor',
  vendor_phone_number: '+254700000000',
  vendor_email: 'vendor@test.com',
  phone: '+254700000000',
  website: 'https://www.testvendor.com',
  acknowledgment_of_requirements: 1,
  system_logo: 'https://via.placeholder.com/150',
  documents: [
    {
      type: 'security_protocols',
      filename: 'security_protocols.pdf',
      fileUrl: 'https://example.com/security_protocols.pdf',
      size: 2048,
    },
    {
      type: 'data_flow_diagrams',
      filename: 'data_flow.pdf',
      fileUrl: 'https://example.com/data_flow.pdf',
      size: 1024,
    },
    {
      type: 'system_architecture',
      filename: 'architecture_document.pdf',
      fileUrl: 'https://example.com/architecture_document.pdf',
      size: 3072,
    },
  ],
}

const useFetchSystemsData = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = () => {
      setLoading(true)
      setError(null)
      setTimeout(() => {
        setData(initialData)
        setLoading(false)
      }, 1000)
    }

    fetchData()
  }, [])

  const saveChanges = (updatedData) => {
    return new Promise((resolve, reject) => {
      setLoading(true)
      setError(null)
      setTimeout(() => {
        const isSuccess = true
        if (isSuccess) {
          setData((prevData) => ({
            ...prevData,
            ...updatedData,
            documents: updatedData.documents || prevData.documents,
            system_logo: updatedData.systemImage
              ? URL.createObjectURL(updatedData.systemImage)
              : prevData.system_logo,
          }))
          setLoading(false)
          resolve()
        } else {
          setLoading(false)
          setError('Failed to save changes.')
          reject(new Error('Failed to save changes.'))
        }
      }, 1000)
    })
  }

  return { data, saveChanges, loading, error }
}

export default useFetchSystemsData
