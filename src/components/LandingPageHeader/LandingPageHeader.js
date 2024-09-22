import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CHeader,
  CHeaderBrand,
  CHeaderNav,
  CNavItem,
  CNavLink,
  CButton,
  CInputGroup,
  CFormInput,
  CImage,
  CCarousel,
  CCarouselItem,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CCarouselCaption,
  CInputGroupText,
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CLink,
  CNav,
  CCardImage,
} from '@coreui/react'
import styles from './Header.module.css'
import Stepper from 'react-stepper-horizontal'
import { cilCheckCircle, cilSearch } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import '@coreui/coreui/dist/css/coreui.min.css'
import afyaLinkLogoWhite from '@src/assets/images/afyaLinkLogoWhite.svg'
import { useAtom } from 'jotai'
import { loggedInUsername, isLoggedIn } from '@src/components/atoms/Atoms'
import { getCookie } from '@src/components/Cookies'

const LandingPageHeader = () => {
  const [activeStep, setActiveStep] = useState(0)
  const [username, setUsername] = useAtom(loggedInUsername)
  const [loginState, setLoginState] = useAtom(isLoggedIn)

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
  const isUserLoggedIn = useLoginState()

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

        {isUserLoggedIn ? (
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
