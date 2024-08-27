import React, { useState } from 'react'
import { appsData } from '@src/dummyData/dummyData'
import AppCard from './apps/AppCard'
import AppsCategoryMenu from './apps/AppsCategoryMenu'
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderNav,
  CNavItem,
  CNavLink,
  CImage,
  CRow,
  CCol,
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from '@coreui/react'
import hixgateLogo from '../../src/assets/images/HIXGateLogo.jpeg'
import whiteLights from '../../src/assets/images/whitebg.png'
import afyaLinkLogoWhite from '@src/assets/images/afyaLinkLogoWhite.svg'
import afyaLinkLogoBlue from '@src/assets/images/afyaLinkLogoBlue.svg'
import { cilCheckCircle, cilGlobeAlt, cilArrowCircleRight, cilArrowCircleLeft } from '@coreui/icons'
import CIcon from '@coreui/icons-react'

const Header = () => (
  <CHeader>
    <CContainer className="d-flex justify-content-between align-items-center bg-transparent">
      <CHeaderBrand href="/" className="me-0">
        <CImage src={afyaLinkLogoWhite} width={200} />
      </CHeaderBrand>

      <CHeaderNav className="mx-auto">
        <CNavItem>
          <CNavLink href="/" style={{ color: '#096BB0' }}>
            HOME
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="/apps" style={{ color: '#096BB0' }}>
            APPS
          </CNavLink>
        </CNavItem>
      </CHeaderNav>
      <CHeaderNav>
        <CNavItem className="border-1 border-[#096BB0] rounded-2xl w-36 mr-4">
          <CNavLink href="/register" className="text-[#096BB0] text-center font-bold">
            SIGN UP
          </CNavLink>
        </CNavItem>
        <CNavItem className="bg-[#096BB0] rounded-2xl w-36 ">
          <CNavLink href="/login" className="text-white text-center font-bold">
            LOGIN
          </CNavLink>
        </CNavItem>
      </CHeaderNav>
    </CContainer>
  </CHeader>
)

const Footer = () => (
  <footer className="footer bg-light text-dark py-4">
    <CContainer fluid>
      <CRow>
        {/* Logo and tagline */}
        <CCol xs={12} md={3} className="mb-4 mb-md-0 items-center text-center">
          <CNavbarBrand href="/" className="d-flex align-items-center mb-2 text-center m-auto">
            <img src={afyaLinkLogoBlue} alt="Afyalink Logo" width="50%" className="m-auto" />
          </CNavbarBrand>
          <p className="small">All-in-one Collaborative API Development Platform</p>
          <div className="flex justify-center social-icons d-flex gap-3 mb-3 m-auto">
            <CIcon icon={cilCheckCircle} size="xl" />
            <CIcon icon={cilCheckCircle} size="xl" />
            <CIcon icon={cilCheckCircle} size="xl" />
            <CIcon icon={cilCheckCircle} size="xl" />
            <CIcon icon={cilCheckCircle} size="xl" />
          </div>
          <CDropdown>
            <CDropdownToggle color="dark">English</CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem href="#">English</CDropdownItem>
              {/* Add more language options as needed */}
            </CDropdownMenu>
          </CDropdown>
        </CCol>

        {/* Navigation columns */}
        <CCol xs={12} md={9}>
          <CRow>
            <CCol xs={6} md={3}>
              <h6 className="mb-3">Download</h6>
              <CNavbarNav className="flex-column">
                <CNavItem>
                  <CNavLink href="#">Download AfyaLink</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">AfyaLink Web</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">AfyaLink CLI</CNavLink>
                </CNavItem>
              </CNavbarNav>
            </CCol>
            <CCol xs={6} md={3}>
              <h6 className="mb-3">Resources</h6>
              <CNavbarNav className="flex-column">
                <CNavItem>
                  <CNavLink href="#">Blog</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Help Docs</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Articles</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Switch from Postman</CNavLink>
                </CNavItem>
              </CNavbarNav>
            </CCol>
            <CCol xs={6} md={3}>
              <h6 className="mb-3">Products</h6>
              <CNavbarNav className="flex-column">
                <CNavItem>
                  <CNavLink href="#">Changelog</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Pricing</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">About us</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Contact us</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Feedback</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">Service status</CNavLink>
                </CNavItem>
              </CNavbarNav>
            </CCol>
            <CCol xs={6} md={3}>
              <h6 className="mb-3">Features</h6>
              <CNavbarNav className="flex-column">
                <CNavItem>
                  <CNavLink href="#">API request</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">API documentation</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">API mocking</CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#">API testing</CNavLink>
                </CNavItem>
              </CNavbarNav>
            </CCol>
          </CRow>
        </CCol>
      </CRow>

      {/* Copyright */}
      <CRow className="mt-4">
        <CCol xs={12} className="text-center ">
          <small>&copy; 2024 Hixgate, Inc.</small>
        </CCol>
      </CRow>
    </CContainer>
  </footer>
)

const Apps = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredApps =
    selectedCategory === 'All'
      ? appsData
      : appsData.filter((app) => app.category === selectedCategory)

  return (
    <div
      style={{
        // backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1)), url(${whiteLights})`,
        opacity: 1,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        backgroundRepeat: false,
      }}
    >
      <Header />
      <div className="text-center my-6">
        {/* <h1 className="text-gray-600">AFYALINK APPS</h1> */}
        <p className="text-xl mt-2 text-gray-500">
          Unlock limitless possibilities and forge connections to a vast universe of APIs.
        </p>
      </div>
      <div className="flex w-5/6 m-auto">
        <div className="w-1/6">
          <AppsCategoryMenu onCategorySelect={setSelectedCategory} />
        </div>
        <div className="w-5/6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-2 mx-auto max-w-7xl">
            {filteredApps.map((app) => (
              <AppCard
                page="my_apps"
                key={app.id}
                title={app.title}
                views={app.views}
                stars={app.stars}
                description={app.description}
                category={app.category}
                bgColor={app.bgColor}
                className="transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Apps
