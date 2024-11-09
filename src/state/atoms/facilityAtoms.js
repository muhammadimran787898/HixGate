import { atom } from 'jotai'

const x = atom('')
const facilityDataAtom = atom(null)
const facilityCodeAtom = atom('')

const globalOrganizationsAtom = atom([])
const globalUserBoardingPassesAtom = atom([])
const selectedOrganizationAtom = atom({})
const boardingPassesAtom = atom([])

export const facilityAtoms = {
  facilityCodeAtom,
  facilityDataAtom,
  globalUserBoardingPassesAtom,
  globalOrganizationsAtom,
  selectedOrganizationAtom,
  boardingPassesAtom,
}
