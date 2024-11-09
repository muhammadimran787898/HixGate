import React, { memo, useEffect } from 'react'
import { useAtomValue, useSetAtom } from 'jotai'
import { useAtom } from 'jotai'
import { useGlobalData } from '@src/GlobalDataContext'
import { useTicketsFetcher } from '@src/components/CustomHooks/PaginatedTicketFetcher'
import {
  authAtoms,
  userDetailsAtoms,
  facilityAtoms,
  ticketAtoms,
  dataLoadingAtoms,
  settingsAtoms,
} from '@src/state/atoms/index'

import {
  useFetchUserOrganizations,
  useFetchBoardingPassesByUser,
  useFetchCurrentUserDetails,
  useFetchCastleSettings,
} from '../hooks/useApiHooks'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const DataFetcher = ({ children }) => {
  const { allTicketsAtom, currentTicketPageAtom } = ticketAtoms
  const { currentUserEmailAtom } = authAtoms
  const { selectedOrganizationAtom } = facilityAtoms
  const { reloadOrganizationsAtom } = dataLoadingAtoms
  const { loggedInUserDetailsAtom } = userDetailsAtoms
  const { generalSettingsAtom } = settingsAtoms

  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)

  const [loggedInUserDetails, setLoggedInUserDetails] = useAtom(loggedInUserDetailsAtom)
  const [castleSettings, setCastleSettings] = useAtom(generalSettingsAtom)

  const {
    organizations,
    isLoading: orgLoading,
    isError: orgError,
  } = useFetchUserOrganizations(currentUserEmail)
  const {
    boardingPasses,
    isLoading: passLoading,
    isError: boardingPassError,
  } = useFetchBoardingPassesByUser(currentUserEmail)
  const {
    userDetails,
    isLoading: userDetailsLoading,
    isError: userDetailsError,
  } = useFetchCurrentUserDetails(currentUserEmail)
  const { settings, isLoading: settingsLoading, isError: settingsError } = useFetchCastleSettings()

  // console.log(settings)

  useEffect(() => {
    if (currentUserEmail) {
      setIsLoading(orgLoading || passLoading || userDetailsLoading)

      if (!orgError && organizations) {
        setUserOrganizations(organizations)
      }

      if (!boardingPassError && boardingPasses) {
        setUserBoardingPasses(boardingPasses)
        updateBoardingPassCounts(boardingPasses)
      }

      if (!userDetailsError && userDetails) {
        setLoggedInUserDetails(userDetails)
      }

      if (!settingsError && settings) {
        setCastleSettings(settings)
      }

      setIsLoading(false)
    }
  }, [currentUserEmail, orgLoading, passLoading, userDetailsLoading, settingsLoading])

  const updateBoardingPassCounts = (boardingPasses) => {
    const passes = Array.isArray(boardingPasses) ? boardingPasses : []
    const counts = passes?.reduce(
      (acc, pass) => {
        if (pass.workflow_state === 'Draft') {
          acc.pending++
        } else {
          acc.complete++
        }
        return acc
      },
      { pending: 0, complete: 0 },
    )
    setBoardingPassCounts(counts)
  }

  return children
}

export default DataFetcher
