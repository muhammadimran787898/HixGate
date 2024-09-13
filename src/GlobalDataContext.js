// GlobalDataContext.js
import React, { createContext, useContext, useState } from 'react'
import { useAtom } from 'jotai'
import { globalOrganizationsAtom, globalUserBoardingPassesAtom } from '@src/components/atoms/Atoms'

const GlobalDataContext = createContext()

export const useGlobalData = () => useContext(GlobalDataContext)

export const GlobalDataProvider = ({ children }) => {
  const [userOrganizations, setUserOrganizations] = useAtom(globalOrganizationsAtom)
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [boardingPassCounts, setBoardingPassCounts] = useState({ pending: 0, complete: 0 })
  const [isLoading, setIsLoading] = useState(true)

  const value = {
    userOrganizations,
    setUserOrganizations,
    userBoardingPasses,
    setUserBoardingPasses,
    boardingPassCounts,
    setBoardingPassCounts,
    isLoading,
    setIsLoading,
  }

  return <GlobalDataContext.Provider value={value}>{children}</GlobalDataContext.Provider>
}
