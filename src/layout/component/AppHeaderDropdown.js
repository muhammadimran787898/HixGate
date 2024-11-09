import React from 'react'
import {
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import { cilLockLocked, cilSettings, cilUser } from '@coreui/icons'
import CIcon from '@coreui/icons-react'

import { useFrappeAuth } from 'frappe-react-sdk'
import { useNavigate } from 'react-router-dom'

import { getCookie, eraseCookie } from '@src/utils/CookieUtils'

const AppHeaderDropdown = () => {
  const { logout } = useFrappeAuth()

  const navigate = useNavigate()
  const currentUserDisplayName = decodeURIComponent(getCookie('loggedInUsername'))
  // const currentUserDisplayName = decodeURIComponent(getCookie('full_name'))

  const logoutHandler = () => {
    logout()
    eraseCookie('username')
    eraseCookie('loggedInUsername')
    eraseCookie('loggedInUserEmail')
    eraseCookie('proxyToken')
    navigate('/')
  }

  const getInitials = (fullName) => {
    const names = fullName.split(' ')
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase()
    } else {
      return `${names[0].charAt(0).toUpperCase()}${names[names.length - 1].charAt(0).toUpperCase()}` // First and last name initials
    }
  }

  const avatarName = getInitials(currentUserDisplayName)

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0 pe-" caret={false}>
        {/* <CAvatar src={avatar8} size="md" /> */}
        <div className=" bg-[#176BB1] p-1.5 text-gray-100 rounded-full min-w-8 text-center">
          {avatarName}
        </div>
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-">
          {currentUserDisplayName.toUpperCase()}
        </CDropdownHeader>
        {/* <CDropdownItem href="#">
          <CIcon icon={cilBell} className="me-2" />
          Updates
          <CBadge color="info" className="ms-2">
            42
          </CBadge>
        </CDropdownItem> */}

        <CDropdownItem href="#" onClick={() => navigate('/profile')}>
          <CIcon icon={cilUser} className="me-2" />
          Profile
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilSettings} className="me-2" />
          Settings
        </CDropdownItem>

        <CDropdownDivider />
        <CDropdownItem href="#" onClick={logoutHandler}>
          <CIcon icon={cilLockLocked} className="me-2" />
          Log out
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
