import useSWR, { mutate } from 'swr'
import { useState } from 'react'
import { useAtom } from 'jotai'
import { facilityAtoms } from '@src/state/atoms/index'
import { createBoardingPass, editBoardingPass, getBoardingPasses } from '../api/boardingPassApi'
import { toastNotification } from '@src/utils/ToastNotifications'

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

// export const useCreateBoardingPass = () => {
//   const createPass = async (data) => {
//     try {
//       const response = await createBoardingPass(data)
//       await mutate('boardingPasses')
//       return response
//     } catch (error) {
//       throw error
//     }
//   }

//   return createPass
// }

export const useCreateBoardingPass = () => {
  const [isLoading, setIsLoading] = useState(false)

  const createPass = async (data) => {
    try {
      setIsLoading(true)
      const response = await createBoardingPass(data)
      await mutate('boardingPasses')
      return response
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false) // Make sure loader is turned off even if there's an error
    }
  }

  return { createPass, isLoading } // Return both the function and loading state
}

export const useEditBoardingPass = () => {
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
