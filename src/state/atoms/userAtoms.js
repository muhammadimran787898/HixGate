import { atom } from 'jotai'

const currentUserDetailsAtom = atom({
  full_name: '',
  user_id: '',
  user_image: '',
})
const loggedInUserDetailsAtom = atom({})

export const userDetailsAtoms = {
  currentUserDetailsAtom,
  loggedInUserDetailsAtom,
}
