import { atom } from 'jotai'
import { getCookie } from '../Cookies'
const currentStepAtom = atom(0)
const facilityCodeAtom = atom('')
const facilityDataAtom = atom(null)
const currentUserDetailsAtom = atom({
  full_name: '',
  user_id: '',
  user_image: '',
})
const globalOrganizationsAtom = atom([])
const globalUserBoardingPassesAtom = atom([])
const isDataLoadedAtom = atom(false)
const selectedOrganizationAtom = atom({})
const loggedInUsername = atom('')
const loggedInUseremail = atom('')
const isLoggedIn = atom(false)
const isLoggedInAtom = atom(false)
const reloadOrganizationsAtom = atom(false)
const currentUserEmailAtom = atom(getCookie('loggedInUserEmail'))
const allTicketsAtom = atom([])
const allTicketsByUserAtom = atom([])
const loggedInUserDetailsAtom = atom({})
const currentTicketPageAtom = atom(1)
const allBoardingPassesAtom = atom([])

export {
  currentUserDetailsAtom,
  loggedInUsername,
  loggedInUseremail,
  currentStepAtom,
  facilityCodeAtom,
  facilityDataAtom,
  globalOrganizationsAtom,
  globalUserBoardingPassesAtom,
  isLoggedIn,
  isLoggedInAtom,
  isDataLoadedAtom,
  selectedOrganizationAtom,
  reloadOrganizationsAtom,
  currentUserEmailAtom,
  allTicketsAtom,
  allTicketsByUserAtom,
  loggedInUserDetailsAtom,
  currentTicketPageAtom,
  allBoardingPassesAtom,
}
