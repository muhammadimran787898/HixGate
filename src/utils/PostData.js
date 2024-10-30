// DataFetcher.js
import React, { useEffect } from 'react'
import { useSetAtom } from 'jotai'
import axios from 'axios'
import { boardingPassesAtom, isLoadingAtom } from '@src/atoms'
import { toastNotification } from './ToastNotifications'
import { extractUserError } from './ExractErrors'
import { useFrappeGetDocList } from 'frappe-react-sdk'

const DataFetcher = ({ children }) => {
  const setBoardingPasses = useSetAtom(boardingPassesAtom)
  const setIsLoading = useSetAtom(isLoadingAtom)

 

  return children
}

export default DataFetcher
