import React, { useEffect } from 'react'
import { useSetAtom } from 'jotai'
import { facilityAtoms, lodingAtoms } from '@src/state/atoms/index'

const DataFetcher = ({ children }) => {
  const { boardingPassesAtom } = facilityAtoms
  const { isLoadingAtom } = lodingAtoms
  const setBoardingPasses = useSetAtom(boardingPassesAtom)
  const setIsLoading = useSetAtom(isLoadingAtom)

 

  return children
}

export default DataFetcher
