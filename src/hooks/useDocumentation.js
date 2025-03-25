import useSWR from 'swr'
import { fetchProductDocumentation } from '@src/api/documentationApi'
import { toastNotification } from '@src/utils/ToastNotifications'

const fetcher = async () => {
  const response = await fetchProductDocumentation()
  return response?.data?.message?.data // Adjust based on your API structure
}

export const useProductDocumentation = () => {
  const {
    data: documentation,
    error,
    isLoading,
    isValidating,
  } = useSWR('productDocumentation', fetcher, {
    revalidateOnFocus: false, // Avoid refetching when tab regains focus
    onError: (err) => {
      console.log(err, 'err')
      toastNotification('Failed to fetch documentation.', 'error')
    },
  })

  return {
    documentation,
    isLoading: isLoading || isValidating,
    error,
  }
}
