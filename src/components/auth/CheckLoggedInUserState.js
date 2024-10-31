import React from 'react'

import { getCookie } from '@src/utils/CookieUtils'

const useLoginState = () => {
  const [username, setUsername] = useAtom(loggedInUsername)
  const [loginState, setLoginState] = useAtom(isLoggedIn)

  useEffect(() => {
    const storedUsername = getCookie('loggedInUsername')
    setUsername(storedUsername)
  }, [setUsername, username])

  useEffect(() => {
    if (username) {
      setLoginState(true)
    } else {
      setLoginState(false)
    }
  }, [username, setLoginState])

  return loginState
}

export default useLoginState
