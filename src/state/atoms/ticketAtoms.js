import { atom } from 'jotai'

const globalUserBoardingPassesAtom = atom([])
const allBoardingPassesAtom = atom([])
const allTicketsAtom = atom([])
const allTicketsByUserAtom = atom([])
const currentTicketPageAtom = atom(1)

export const ticketAtoms = {
  globalUserBoardingPassesAtom,
  allBoardingPassesAtom,
  allTicketsAtom,
  allTicketsByUserAtom,
  currentTicketPageAtom,
}
