import { atom } from 'jotai'
import { getCookie } from './Cookies'

const currentUserDetailsAtom = atom({
  full_name: decodeURIComponent(getCookie('full_name')) || '',
  user_id: getCookie('user_id'),
  user_image: getCookie('user_image'),
})

export { currentUserDetailsAtom }
