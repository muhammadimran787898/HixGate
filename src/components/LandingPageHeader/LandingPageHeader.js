import React, { useState, useEffect } from 'react'
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderNav,
  CNavItem,
  CNavLink,
  CImage,
} from '@coreui/react'
import styles from './Header.module.css'
import '@coreui/coreui/dist/css/coreui.min.css'
import afyaLinkLogoWhite from '@src/assets/images/afyaLinkLogoWhite.svg'
import { useAtom } from 'jotai'
import { authAtoms } from '@src/state/atoms/authAtoms'

import { getCookie,eraseCookie } from '@src/utils/CookieUtils'
import { useFrappeAuth } from 'frappe-react-sdk'
import { useNavigate } from 'react-router-dom'

const useLoginState = () => {
  const { loggedInUsername, isLoggedInAtom } = authAtoms
  const [username, setUsername] = useAtom(loggedInUsername)
  const [isLoggedIn, setIsLoggedIn] = useAtom(isLoggedInAtom)

  useEffect(() => {
    const storedUsername = getCookie('loggedInUsername')
    setUsername(storedUsername)
  }, [setUsername])

  useEffect(() => {
    setIsLoggedIn(Boolean(username))
  }, [username, setIsLoggedIn])

  return { isLoggedIn, username, setIsLoggedIn }
}

const LandingPageHeader = () => {
  const { isLoggedIn, username, setIsLoggedIn } = useLoginState()

  const [activeStep, setActiveStep] = useState(0)
  const { logout } = useFrappeAuth()
  const navigate = useNavigate()

  useEffect(() => {
    // console.log('Login state:', isLoggedIn)
    // console.log('Username:', username)
  }, [isLoggedIn, username])

  const dashboardLinkStyle = {
    color: '#096BB0',
    border: '1px solid #096BB0',
    borderRadius: '0.5rem',
    padding: '0.5rem 1rem',
    transition: 'all 0.3s ease',
    position: 'relative',
  }

  const otherLinkStyle = {
    color: '#096BB0',
    margin: '0.5rem',
    padding: '0.5rem 0.5rem',
    transition: 'all 0.3s ease',
    position: 'relative',
  }

  const logoutHandler = () => {
    logout()
    eraseCookie('username')
    eraseCookie('loggedInUsername')
    eraseCookie('loggedInUserEmail')
    eraseCookie('proxyToken')
    setIsLoggedIn(false)
    navigate('/')
  }

  return (
    <CHeader>
      <CContainer className="d-flex justify-content-between align-items-center bg-transparent w-full">
        <CHeaderBrand href="/" className="me-0">
          <CImage src={afyaLinkLogoWhite} width={200} />
        </CHeaderBrand>

        <CHeaderNav className="mx-auto">
          <CNavItem>
            <CNavLink href="/" className={styles.dashboardLink} style={otherLinkStyle}>
              HOME
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="/apps" className={styles.dashboardLink} style={otherLinkStyle}>
              APPS
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink
              href="/afyalink-support"
              className={styles.dashboardLink}
              style={otherLinkStyle}
            >
              SUPPORT
            </CNavLink>
          </CNavItem>
        </CHeaderNav>

        {isLoggedIn ? (
          <CHeaderNav>
            <CNavItem>
              <CNavLink
                href="/control-tower"
                className={styles.dashboardLink}
                style={dashboardLinkStyle}
              >
                DASHBOARD
              </CNavLink>
            </CNavItem>
            <CNavItem className="bg-[#096BB0] rounded-lg w-24 ml-2">
              <CNavLink
                onClick={logoutHandler}
                className="text-white text-center font-bold cursor-pointer"
              >
                LOGOUT
              </CNavLink>
            </CNavItem>
          </CHeaderNav>
        ) : (
          <CHeaderNav>
            <CNavItem>
              <CNavItem>
                <CNavLink
                  href="/register"
                  className={styles.dashboardLink}
                  style={dashboardLinkStyle}
                >
                  SIGN UP
                </CNavLink>
              </CNavItem>
            </CNavItem>
            <CNavItem className="bg-[#096BB0] rounded-lg w-24 ml-2">
              <CNavLink href="/login" className="text-white text-center font-bold">
                LOGIN
              </CNavLink>
            </CNavItem>
          </CHeaderNav>
        )}
      </CContainer>
    </CHeader>
  )
}

export default LandingPageHeader
