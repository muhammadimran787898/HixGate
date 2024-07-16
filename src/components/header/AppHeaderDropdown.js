import React, { useEffect } from 'react'
import {
  CAvatar,
  CBadge,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'
import {
  cilBell,
  cilCreditCard,
  cilCommentSquare,
  cilEnvelopeOpen,
  cilFile,
  cilLockLocked,
  cilSettings,
  cilTask,
  cilUser,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'

import avatar8 from './../../assets/images/avatars/8.jpg'

import { useFrappeAuth } from 'frappe-react-sdk'
import { useNavigate } from 'react-router-dom'
import { eraseCookie, getCookie } from '../Cookies'

const AppHeaderDropdown = () => {
  const { logout } = useFrappeAuth()
  const navigate = useNavigate()
  const currentUserDisplayName = decodeURIComponent(getCookie('full_name'))

  const logoutHandler = () => {
    logout()
    eraseCookie('username')
    navigate('/')
  }

  const getInitials = (fullName) => {
    const names = fullName.split(' ')
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase() // Only first name available
    } else {
      return `${names[0].charAt(0).toUpperCase()}${names[names.length - 1].charAt(0).toUpperCase()}` // First and last name initials
    }
  }

  const avatarName = getInitials(currentUserDisplayName)

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0 pe-" caret={false}>
        {/* <CAvatar src={avatar8} size="md" /> */}
        <div className=" bg-gray-500 p-1.5 rounded-full min-w-8 text-center">{avatarName}</div>
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-body-secondary fw-semibold mb-">
          {currentUserDisplayName}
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
