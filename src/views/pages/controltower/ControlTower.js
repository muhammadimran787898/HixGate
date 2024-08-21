import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'
import UserProvider from '@src/components/UserContext'
import { useAtom, useSetAtom } from 'jotai'
import { currentUserDetailsAtom } from '@src/components/atoms/Atoms'
import { getCookie } from '@src/components/Cookies'

const ControlTower = () => {
  const [data, setControlData] = useState(null)
  const currentUserData = useAtom(currentUserDetailsAtom)

  console.log(currentUserData)
  const userrrr = getCookie('full_name')
  console.log(userrrr)

  if (data == null) {
    return <EmptyPage />
  } else {
    return <>Control Tower </>
  }
}

export default ControlTower
