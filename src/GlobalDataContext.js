import React, { createContext, useContext, useState } from 'react'
import { useAtom } from 'jotai'
import { facilityAtoms } from '@src/state/atoms/facilityAtoms'

const GlobalDataContext = createContext()

export const useGlobalData = () => useContext(GlobalDataContext)

export const GlobalDataProvider = ({ children }) => {
  const { globalOrganizationsAtom, globalUserBoardingPassesAtom } = facilityAtoms

  const [userOrganizations, setUserOrganizations] = useAtom(globalOrganizationsAtom)
  const [userBoardingPasses, setUserBoardingPasses] = useAtom(globalUserBoardingPassesAtom)
  const [boardingPassCounts, setBoardingPassCounts] = useState({ pending: 0, complete: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [certificationcount, setcertificationcount] = useState()

  const value = {
    userOrganizations,
    setUserOrganizations,
    userBoardingPasses,
    setUserBoardingPasses,
    boardingPassCounts,
    setBoardingPassCounts,
    isLoading,
    setIsLoading,
    certificationcount,
    setcertificationcount,
  }

  return <GlobalDataContext.Provider value={value}>{children}</GlobalDataContext.Provider>
}
