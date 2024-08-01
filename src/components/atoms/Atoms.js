import { atom } from 'jotai'
const currentStepAtom = atom(0)
const facilityCodeAtom = atom('')
const facilityDataAtom = atom(null)
const currentUserDetailsAtom = atom({
  full_name: '',
  user_id: '',
  user_image: '',
})

export { currentUserDetailsAtom, currentStepAtom, facilityCodeAtom, facilityDataAtom }
