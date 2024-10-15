// ------------------------- CRUD USING REACT FRAPPE SDK---------------------
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk'

const { data, error, isLoading } = useFrappeGetDocList('HIE Client', {
  fields: ['industry', 'organization_name'],
  filters: [],
  orFilters: [],
  limit_start: 0,
  limit: 10,
  orderBy: {
    field: 'creation',
    order: 'desc',
  },
  asDict: false,
})

useEffect(() => {
  if (data) {
    // console.log('Data received using Frappe-React-SDK:', data)
  }
  if (error) {
    // console.error('Error:', error)
  }
}, [data, error])

if (isLoading) {
  // console.log('Loading...')
}

// ------------------ POST REQUEST ----------------------
const { createDoc, loading, postError, isCompleted, reset } = useFrappeCreateDoc()

const submitContactDetails = (data) => {
  // console.log(data)

  try {
    const formattedData = {
      ...data,
      telephone_no: `+${data.telephone_no.slice(0, 3)}-${data.telephone_no.slice(3)}`,
      contact_telephone: `+${data.contact_telephone.slice(0, 3)}-${data.contact_telephone.slice(3)}`,
    }
    const result = createDoc('HIE Client', formattedData)
    // console.log(result)
    handleNext()
  } catch (e) {
    console.error('Error creating document:', postError)
  } finally {
    // console.log('finally')
  }
}

// ------------------ DEACTIVATE USER ----------------------
const accountActivationHandler = async (data) => {
  const testingData = {
    email: 'scm@mail.com',
  }
  const url = `${import.meta.env.VITE_FRAPPE_SERVER_BASE_URL}/api/method/hie_castle.hie_castle.api.user.deactivate_user`
  try {
    const response = await fetcher(url, token, testingData)
    console.log('Response:', response)
  } catch (error) {
    console.error('Error:', error)
  }
}
