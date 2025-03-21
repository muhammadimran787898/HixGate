import React, { useState, useEffect, useCallback, useRef } from 'react'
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

import { getCookie, eraseCookie } from '@src/utils/CookieUtils'
import { useFrappeAuth } from 'frappe-react-sdk'
import { useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react' // Importing icons from lucide-react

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

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { logout } = useFrappeAuth()
  const navigate = useNavigate()

  const menuRef = useRef()

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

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
  const handleLogout = useCallback(() => {
    logout()
    eraseCookie('username')
    eraseCookie('loggedInUsername')
    eraseCookie('loggedInUserEmail')
    eraseCookie('proxyToken')
    setIsLoggedIn(false)
    navigate('/')
    setIsMenuOpen(false)
  }, [logout, setIsLoggedIn, navigate])

  return (
    <CHeader className="bg-white shadow-md fixed w-full z-50">
      <CContainer className="flex justify-between items-center">
        <CHeaderBrand href="/" className="flex-shrink-0">
          <CImage src={afyaLinkLogoWhite} alt="AfyaLink Logo" className={styles.logo} />
        </CHeaderBrand>

        <CHeaderNav className="hidden md:flex space-x-4">
          <CNavItem>
            <CNavLink href="/" className={`${styles.dashboardLink} relative`}>
              HOME
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="/apps" className={`${styles.dashboardLink} relative`}>
              APPS
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="/afyalink-support" className={`${styles.dashboardLink} relative`}>
              SUPPORT
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
            </CNavLink>
          </CNavItem>
        </CHeaderNav>

        <CHeaderNav className="hidden md:flex space-x-4">
          {isLoggedIn ? (
            <>
              <CNavItem>
                <CNavLink href="/control-tower" className={`${styles.dashboardLink} relative`}>
                  DASHBOARD
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  onClick={handleLogout}
                  className="bg-[#096BB0] text-white px-4 py-2 rounded-lg font-bold relative hover:bg-[#096BB0] transition-colors duration-300"
                >
                  LOGOUT
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
            </>
          ) : (
            <>
              <CNavItem>
                <CNavLink href="/register" className={`${styles.dashboardLink} relative`}>
                  SIGN UP
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  href="/login"
                  className="bg-[#096BB0] text-white px-4 py-2 rounded-lg font-bold relative hover:bg-[#096BB0] transition-colors duration-300"
                >
                  LOGIN
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
            </>
          )}
        </CHeaderNav>

        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            type="button"
            className="text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </CContainer>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu" ref={menuRef}>
          <CContainer className="px-4 pt-2 pb-4 space-y-1 ">
            <CHeaderNav className="flex flex-col items-start">
              <CNavItem>
                <CNavLink
                  href="/"
                  className={`${styles.dashboardLink} block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 relative`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  HOME
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  href="/apps"
                  className={`${styles.dashboardLink} block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 relative`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  APPS
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>
              <CNavItem>
                <CNavLink
                  href="/afyalink-support"
                  className={`${styles.dashboardLink} block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 relative`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  SUPPORT
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                </CNavLink>
              </CNavItem>

              {isLoggedIn ? (
                <>
                  <CNavItem>
                    <CNavLink
                      href="/control-tower"
                      className={`${styles.dashboardLink} block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 relative`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      DASHBOARD
                      <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                    </CNavLink>
                  </CNavItem>
                  <CNavItem className=" bg-[#096BB0] rounded-lg w-24 ml-2">
                    <CNavLink onClick={handleLogout} className=" text-white text-center font-bold">
                      LOGOUT
                    </CNavLink>
                  </CNavItem>
                </>
              ) : (
                <>
                  <CNavItem>
                    <CNavLink
                      href="/register"
                      className={`${styles.dashboardLink} block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-blue-800 relative`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      SIGN UP
                      <span className="absolute left-0 bottom-0 w-full h-0.5 bg-[#096BB0] transform scale-x-0 transition-transform duration-300 hover:scale-x-100"></span>
                    </CNavLink>
                  </CNavItem>
                  <CNavItem className=" bg-[#096BB0] rounded-lg w-24 ml-2">
                    <CNavLink
                      href="/login"
                      className=" text-white text-center font-bold"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      LOGIN
                    </CNavLink>
                  </CNavItem>
                </>
              )}
            </CHeaderNav>
          </CContainer>
        </div>
      )}
    </CHeader>
  )
}

export default React.memo(LandingPageHeader)
