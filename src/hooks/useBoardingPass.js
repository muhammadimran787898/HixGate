import useSWR, { mutate } from 'swr'
import { useAtom } from 'jotai'
import { allBoardingPassesAtom } from '@src/components/atoms/Atoms'
import { createBoardingPass, getBoardingPasses } from '../api/boardingPassApi'

const fetcher = () => getBoardingPasses().then((res) => res.data)

export const useBoardingPasses = () => {
  const [allBoardingPasses, setAllBoardingPasses] = useAtom(allBoardingPassesAtom)

  const { data, error, isLoading } = useSWR('boardingPasses', fetcher, {
    revalidateOnFocus: false,
    onSuccess: (data) => {
      setAllBoardingPasses(data.data)
    },
    onError: (err) => {
      console.error('Failed to fetch boarding passes:', err)
    },
  })

  return {
    boardingPasses: allBoardingPasses,
    isLoading,
    isError: error,
  }
}

// export const useCreateBoardingPass = () => {
//   const [allBoardingPasses, setAllBoardingPasses] = useAtom(allBoardingPassesAtom)

//   const createPass = async (data) => {
//     await createBoardingPass(data)
//     mutate('boardingPasses')
//   }

//   return createPass
// }

export const useCreateBoardingPass = () => {
  const [allBoardingPasses, setAllBoardingPasses] = useAtom(allBoardingPassesAtom)

  const createPass = async (data) => {
    try {
      const response = await createBoardingPass(data)
      await mutate('boardingPasses')
      return response // Return the response so it can be used by the calling function
    } catch (error) {
      throw error // Propagate the error to be handled by the calling function
    }
  }

  return createPass
}
