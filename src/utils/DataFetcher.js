import React, { memo, useEffect } from 'react'
import { useAtom, useSetAtom } from 'jotai'
import { getCookie } from '@src/utils/CookieUtils'
import { useGlobalData } from '@src/GlobalDataContext'
import { useTicketsFetcher } from '@src/components/CustomHooks/PaginatedTicketFetcher'
import {
  authAtoms,
  userDetailsAtoms,
  facilityAtoms,
  ticketAtoms,
  dataLoadingAtoms,
  settingsAtoms,
  // AllsystemcertificationAtom,
} from '@src/state/atoms/index'

import {
  useFetchUserOrganizations,
  useFetchBoardingPassesByUser,
  useFetchCurrentUserDetails,
  useFetchCastleSettings,
  useFetchCertificationSystem,
} from '../hooks/useApiHooks'

const DataFetcher = ({ children }) => {
  const { allTicketsAtom, currentTicketPageAtom } = ticketAtoms
  const { currentUserEmailAtom } = authAtoms
  const { selectedOrganizationAtom } = facilityAtoms
  const { reloadOrganizationsAtom } = dataLoadingAtoms
  const { loggedInUserDetailsAtom } = userDetailsAtoms
  const { generalSettingsAtom } = settingsAtoms

  // const { systemCertificationAtom } = AllsystemcertificationAtom

  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)

  const [loggedInUserDetails, setLoggedInUserDetails] = useAtom(loggedInUserDetailsAtom)
  const [castleSettings, setCastleSettings] = useAtom(generalSettingsAtom)
  // const SystemCertification = useSetAtom(systemCertificationAtom)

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

  const loggedInUserEmail = getCookie('loggedInUserEmail')
  // const setSystemCertification = useSetAtom(AllsystemcertificationAtom)

  const {
    certificationSystem,
    isLoading: systemLoading,
    isError: systemError,
  } = useFetchCertificationSystem(loggedInUserEmail)

  useEffect(() => {
    if (settings) {
      setCastleSettings(settings)
    }
    if (currentUserEmail) {
      setIsLoading(orgLoading || passLoading || userDetailsLoading || systemLoading)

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
      
      // if (!settingsError && certificationSystem && certificationSystem.length > 0) {
      //   setSystemCertification(certificationSystem)
      // }

      setIsLoading(false)
    }
  }, [
    currentUserEmail,
    orgLoading,
    passLoading,
    userDetailsLoading,
    settingsLoading,
    systemLoading,
    settings
    // certificationSystem,
    // systemError,
    // setSystemCertification,
  ])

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
