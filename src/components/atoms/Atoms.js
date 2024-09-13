import { atom } from 'jotai'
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

const loggedInUsername = atom('')
const loggedInUseremail = atom('')
const isLoggedIn = atom(false)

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
  isDataLoadedAtom,
}
