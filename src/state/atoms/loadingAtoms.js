import { atom } from 'jotai'

const isDataLoadedAtom = atom(false)
const reloadOrganizationsAtom = atom(false)
const isLoadingAtom = atom(true)

export const dataLoadingAtoms = {
  isDataLoadedAtom,
  reloadOrganizationsAtom,
  isLoadingAtom,
}
