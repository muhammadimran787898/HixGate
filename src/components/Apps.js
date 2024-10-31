import React, { useState, useEffect } from 'react'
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
import whiteLights from '../../src/assets/images/whitebg.png'
import afyaLinkLogoWhite from '@src/assets/images/afyaLinkLogoWhite.svg'
import afyaLinkLogoBlue from '@src/assets/images/afyaLinkLogoBlue.svg'
import { cilCheckCircle, cilGlobeAlt, cilArrowCircleRight, cilArrowCircleLeft } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import LandingPageHeader from './LandingPageHeader/LandingPageHeader'

const Apps = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredApps =
    selectedCategory === 'All'
      ? appsData
      : appsData.filter((app) => app.category === selectedCategory)

  return (
    <div className="bg-white min-h-full relative">
      <LandingPageHeader />
      <div className="w-full text-center my-6 grid ">
        {/* <h1 className="text-gray-600">AFYALINK APPS</h1> */}
        <h2 className="text-xl mt-3 text-gray-900 font-bold">
          Unlock limitless possibilities and forge connections to a vast universe of{' '}
          <span className="text-[#096bb0]">APIs</span>.
        </h2>
      </div>
      <div className="w-full md:w-[90%] m-auto">
        <div className="w-full sm:flex relative">
          <div className="w-full sm:w-1/6 sm:min-w-60 top-0 md:relative md:border-s-1 ">
            <AppsCategoryMenu onCategorySelect={setSelectedCategory} />
          </div>
          <div className="w-full sm:w-5/6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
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
      </div>

      <footer className="bg-light text-dark py-5">
        <CContainer>
          <CRow className="justify-content-center text-center">
            <CCol xs={12} md={4} className="mb-0">
              <CNavbarBrand href="/" className="d-inline-block mb-0">
                <img src={afyaLinkLogoBlue} alt="AfyaLink Logo" width="200" className="img-fluid" />
              </CNavbarBrand>
              <p className="text-lg mt-3">All-in-one Collaborative API Development Platform</p>
            </CCol>
          </CRow>
          <CRow className="mt-1">
            <CCol className="text-center">
              <small>&copy; {new Date().getFullYear()} AfyaLink, Inc. All rights reserved.</small>
            </CCol>
          </CRow>
        </CContainer>
      </footer>
    </div>
  )
}

export default Apps
