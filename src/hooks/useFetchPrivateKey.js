import useSWR from 'swr'
import { useAtom } from 'jotai'
import { privateKeyAtom } from '@src/components/atoms/Atoms'
import { fetchBoardingPassPrivateKey } from '../api/boardingPassApi'

export const usePrivateKeys = (boardingPassName) => {
  const [privateKey, setPrivateKey] = useAtom(privateKeyAtom)

  // Only fetch when boardingPassName is provided
  const { data, error, isLoading, mutate } = useSWR(
    boardingPassName ? ['privateKey', boardingPassName] : null,
    async () => await fetchBoardingPassPrivateKey(boardingPassName),
    {
      revalidateOnFocus: false,
      onSuccess: (data) => {
        setPrivateKey(data.data.private_key)
      },
      onError: (err) => {
        console.error('Failed to fetch private key:', err)
      },
    },
  )

  return {
    privateKey,
    isLoading,
    error,
    refetch: mutate,
  }
}
