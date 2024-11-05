import useSWR, { mutate } from 'swr'
import { useAtom } from 'jotai'
import { createBoardingPass, getBoardingPasses } from '../api/boardingPassApi'
import { facilityAtoms } from '@src/state/atoms/index'
import { createBoardingPass, editBoardingPass, getBoardingPasses } from '../api/boardingPassApi'

const fetcher = () => getBoardingPasses().then((res) => res.data)

export const useBoardingPasses = () => {
  const { allBoardingPassesAtom } = facilityAtoms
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

export const updateBoardingPass = (id, data) => {
  return axiosInstance.put(`${ENDPOINTS.HIXGATE_FETCH_FACILITIES}${id}`, data, {
    headers: {
      Authorization: `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`,
    },
  })
}

export const useCreateBoardingPass = () => {
  const [allBoardingPasses, setAllBoardingPasses] = useAtom(globalUserBoardingPassesAtom)

  const createPass = async (data) => {
    try {
      const response = await createBoardingPass(data)
      await mutate('boardingPasses')
      return response
    } catch (error) {
      throw error
    }
  }

  return createPass
}

export const useEditBoardingPass = () => {
  const [allBoardingPasses, setAllBoardingPasses] = useAtom(globalUserBoardingPassesAtom)

  const editPass = async (id, data) => {
    try {
      const response = await editBoardingPass(id, data)
      await mutate('boardingPasses') // Revalidate SWR cache
      toastNotification('Boarding pass updated successfully', 'success')
      return response
    } catch (error) {
      console.error('Failed to edit boarding pass:', error)
      throw error
    }
  }

  return { editPass }
}
