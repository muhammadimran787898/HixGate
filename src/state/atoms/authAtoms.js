import { atom } from 'jotai'
import { getCookie } from '@src/utils/CookieUtils'

// Authentication-related atoms
const isLoggedInAtom = atom(false)
const isLoggedIn = atom(false)
const loggedInUsername = atom('')
const loggedInUseremail = atom('')
const loggedInUserAtom = atom({})
const currentUserEmailAtom = atom(getCookie('loggedInUserEmail'))

export const authAtoms = {
  isLoggedIn,
  isLoggedInAtom,
  loggedInUsername,
  loggedInUseremail,
  currentUserEmailAtom,
  loggedInUserAtom,
}
