import { fetchSystems } from '@src/api/systemsApi'
import { toastNotification } from '@src/utils/ToastNotifications'
import useSWR from 'swr'

const fetcher = () => fetchSystems()

export const useSystems = () => {
  const { data, error, isLoading } = useSWR('systems', fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    onError: (err) => {
      console.error('Failed to fetch systems:', err)
      toastNotification('Failed to fetch systems', 'error')
    },
  })

  return {
    systems: data?.message || [],
    isLoading,
    isError: !!error,
  }
}
