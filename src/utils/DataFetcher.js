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
} from '@src/state/atoms/index'

import {
  useFetchUserOrganizations,
  useFetchBoardingPassesByUser,
  useFetchCurrentUserDetails,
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

  const { setUserOrganizations, setUserBoardingPasses, setBoardingPassCounts, setIsLoading } =
    useGlobalData()

  const [currentUserEmail, setCurrentUserEmail] = useAtom(currentUserEmailAtom)

  const selectedOrganization = useAtomValue(selectedOrganizationAtom)
  const reloadOrganization = useAtomValue(reloadOrganizationsAtom)
  const [allTickets, setAllTickets] = useAtom(allTicketsAtom)

  const currentTicketPage = useAtomValue(currentTicketPageAtom)
  const [loggedInUserDetails, setLoggedInUserDetails] = useAtom(loggedInUserDetailsAtom)

  const { fetchAllTickets, pageSize } = useTicketsFetcher()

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

      setIsLoading(false)
    }
  }, [currentUserEmail, orgLoading, passLoading, userDetailsLoading])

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
