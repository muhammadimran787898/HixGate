import { atom } from 'jotai'

const currentUserDetailsAtom = atom({
  full_name: '',
  user_id: '',
  user_image: '',
})

export { currentUserDetailsAtom }
