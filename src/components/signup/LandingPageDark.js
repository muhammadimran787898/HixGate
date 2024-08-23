import React, { useState } from 'react'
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
  CNavbar,
  CNavbarBrand,
  CNavbarNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CLink,
} from '@coreui/react'
import Stepper from 'react-stepper-horizontal'
import {
  cilCheckCircle,
  cilBuilding,
  cilLockLocked,
  cilSettings,
  cilApps,
  cilArrowRight,
  cilArrowCircleRight,
  cilArrowCircleLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import '@coreui/coreui/dist/css/coreui.min.css'
import hixgateLogo from '../../../../src/assets/images/HIXGateLogo.jpeg'
import lights from '../../../../src/assets/images/whitebg.png'
import codebg from '../../../../src/assets/images/codebg.jpg'

const LandingPageDark = () => {
  const [activeStep, setActiveStep] = useState(0)

  const features = [
    {
      title: 'Unified Access',
      subtitle: 'Connect to multiple systems seamlessly',
      description: 'Access HMIS, client registry, and more through a single portal',
      image: '/path/to/unified-access-image.jpg',
    },
    {
      title: 'Secure API Integration',
      subtitle: 'Effortless and safe system integration',
      description: 'Obtain credentials and integrate your systems with ease',
      image: '/path/to/api-integration-image.jpg',
    },
    {
      title: 'Multi-platform Support',
      subtitle: 'Access anywhere, anytime',
      description: 'Use web and mobile apps for all user types',
      image: '/path/to/multi-platform-image.jpg',
    },
    {
      title: 'Scalable Solutions',
      subtitle: 'Grow with your needs',
      description: 'Solutions for individual users to large hospital networks',
      image: '/path/to/scalable-solutions-image.jpg',
    },
  ]

  const featuredApps = [
    {
      title: 'HMIS Integration',
      description:
        'Seamlessly integrate health management information systems for improved data flow and analysis.',
    },
    {
      title: 'Client Registry',
      description:
        'Maintain a comprehensive and secure database of client information for better service delivery.',
    },
    {
      title: 'Facilities Registry',
      description:
        'Manage and track healthcare facilities efficiently with our robust registry system.',
    },
    {
      title: 'Mobile Health Companion',
      description:
        'Empower healthcare workers with a mobile solution for on-the-go access to critical information.',
    },
  ]
  const bgStyle = {
    // backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.1)), url(${lights})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    color: 'black',
    FontFace: 'TimesNewRoman',
  }

  const steps = [
    {
      icon: cilBuilding,
      title: 'Register your facility',
      description: 'Quick and easy registration process for your healthcare facility.',
    },
    {
      icon: cilLockLocked,
      title: 'Obtain API credentials',
      description: 'Secure API credentials for safe and authorized access.',
    },
    {
      icon: cilSettings,
      title: 'Integrate with your existing systems',
      description: 'Seamless integration with your current healthcare management systems.',
    },
    {
      icon: cilApps,
      title: 'Access multiple registries and services',
      description: 'Gain access to a wide range of healthcare registries and services.',
    },
  ]

  const StepCard = ({ step, index }) => (
    <CCard
      className="shadow-sm hover-shadow transition-all duration-300 border-[#096BB0] bg-transparent text-white border"
      style={{ height: '260px' }}
    >
      <CCardBody className="d-flex flex-column align-items-center text-center h-100">
        <div className="rounded-circle bg-light p-3 mb-3">
          <CIcon icon={step.icon} size="xxl" className="text-info" />
        </div>
        <CCardTitle className="h5 mb-3">
          {index + 1}. {step.title}
        </CCardTitle>
        <div className="flex-grow-1 overflow-auto mb-3">
          <CCardText>{step.description}</CCardText>
        </div>
        <CLink variant="outline" className="mt-auto text-[#096BB0]">
          Learn More
        </CLink>
      </CCardBody>
    </CCard>
  )

  const HowItWorks = () => (
    <CContainer className="my-5">
      <Stepper
        steps={steps.map((step) => ({ title: step.title }))}
        activeStep={activeStep}
        activeColor="#096BB0"
        completeColor="#07591c"
        activeTitleColor="#096BB0"
        completeTitleColor="#07591c"
      />
      <CRow className="justify-content-center mt-5">
        <CCol xs={12} md={8} lg={6}>
          <StepCard step={steps[activeStep]} index={activeStep} />
        </CCol>
      </CRow>
      <CRow className="justify-content-center mt-4">
        <CCol xs={12} md={8} lg={6} className="d-flex justify-content-between">
          <CButton
            color="primary"
            variant="outline"
            onClick={() => setActiveStep(activeStep - 1)}
            disabled={activeStep === 0}
            style={{ borderColor: '#096BB0', color: 'white' }}
          >
            <span>
              Previous
              {/* <CIcon icon={cilArrowCircleLeft} size="xl" /> */}
            </span>
          </CButton>
          <CButton
            // color="primary"
            onClick={() => setActiveStep(activeStep + 1)}
            disabled={activeStep === steps.length - 1}
            style={{ backgroundColor: '#096BB0', borderColor: '#096BB0', color: 'white' }}
          >
            <span>
              Next
              {/* <CIcon icon={cilArrowCircleRight} size="xl" /> */}
            </span>
          </CButton>
        </CCol>
      </CRow>
    </CContainer>
  )

  const Header = () => (
    <CHeader className="bg-transparent py-4 border-0">
      <CContainer className="d-flex justify-content-between align-items-center">
        <CHeaderBrand href="#" className="mb-0">
          <CImage src={hixgateLogo} width={120} />
        </CHeaderBrand>
        <CHeaderNav className="mx-auto">
          <CNavItem>
            <CNavLink href="/" style={{ color: 'white' }}>
              HOME
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="/apps" style={{ color: 'white' }}>
              APPS
            </CNavLink>
          </CNavItem>
        </CHeaderNav>
        <CHeaderNav>
          <CNavItem className="bg-[#096BB0] rounded-2xl w-36">
            <CNavLink href="/login" className="text-white text-center font-bold">
              LOGIN
            </CNavLink>
          </CNavItem>
        </CHeaderNav>
      </CContainer>
    </CHeader>
  )

  const [viewSearch, setViewSearch] = useState(false)

  const Hero = () => (
    <div className="flex flex-col items-center text-center w-1/2 ">
      <div className="text-gray-800">
        <h1 className="text-6xl mb-3 text-white">AFYALINK API GATEWAY</h1>
        <p className="text-2xl text-gray-100">
          Streamline Healthcare Access with Our Integrated API Solutions
        </p>

        {/* <p className="text-xl mb-6">
          Empowering hospitals and medical facilities with seamless connectivity to essential
          systems and registries
        </p> */}
        <CInputGroup className="mb-6 max-w-md mx-auto ">
          {viewSearch && <CFormInput placeholder="Search..." aria-label="Search more" />}

          <div className="flex justify-evenly m-auto">
            <CButton
              type="button"
              color="info"
              style={{
                backgroundColor: '#096BB0',
                borderColor: '#096BB0',
                color: 'white',
              }}
              onClick={() => setViewSearch(!viewSearch)}
            >
              Search Apps
            </CButton>

            <CButton
              type="button"
              color="success"
              // variant="outline"
              style={{
                // borderColor: '#07591c',
                color: 'white',
                marginLeft: '2rem',
                transition: 'all 0.3s ease',
              }}
              // className="hover:bg-green-600 hover:text-white"
            >
              Start Building &gt;&gt;
            </CButton>
          </div>
        </CInputGroup>
      </div>
    </div>
  )

  const FeaturedApps = () => (
    <div
      className="flex rounded-lg py-16 bg-opacity-40 max-w-full w-full"
      // style={{
      //   backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1)), url(${lights})`,  backgroundSize: 'cover',
      //   backgroundPosition: 'center',
      // }}
    >
      <div className="w-3/4">
        <CCarousel controls indicators light>
          {featuredApps.map((feature, index) => (
            <CCarouselItem key={index} className="p-8 text-center">
              <h1 className="text-2xl font-semibold text-gray-100 mb-4">{feature.title}</h1>
              <p className="text-lg text-gray-200 mb-10">{feature.description}</p>
            </CCarouselItem>
          ))}
        </CCarousel>
      </div>

      <div className="w-1/4 items-center m-auto text-center">
        <p className="text-4xl text-center text-white ">Featured Apps</p>
        <CButton
          type="button"
          color="info"
          variant="outline"
          style={{
            // backgroundColor: '#096BB0',
            borderColor: '#096BB0',
          }}
          href="/apps"
        >
          Browse All
        </CButton>
      </div>
    </div>
  )

  const KeyFeatures = () => (
    <div className="my-12">
      {/* <p className="text-4xl text-center text-[#096BB0]">Key Features</p> */}
      <div className="grid grid-cols-1 md:grid-cols-4 text-gray-200">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`p-2 mt-7 relative flex flex-col items-center text-center ${
              index < features.length - 1
                ? 'after:content-[""] after:absolute after:right-0 after:top-[10%] after:h-[80%] after:w-px after:bg-gray-900/30'
                : ''
            }`}
          >
            <p className="flex items-center justify-center text-2xl text-gray-200">
              <span className="mr-2">
                <CIcon icon={cilCheckCircle} height={24} style={{ color: '#096BB0' }} />
              </span>
              {feature.title}
            </p>
            <p className="text-lg">{feature.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  )

  const Footer = () => (
    <footer className="footer bg-dark text-light py-4">
      <CContainer fluid>
        <CRow>
          {/* Logo and tagline */}
          <CCol xs={12} md={3} className="mb-4 mb-md-0">
            <CNavbarBrand href="/" className="d-flex align-items-center mb-2">
              <img src={hixgateLogo} alt="Hixgate Logo" height="30" />
              {/* <span className="ms-2 h5 mb-0">Hixgate</span> */}
            </CNavbarBrand>
            <p className="small">All-in-one Collaborative API Development Platform</p>
            <div className="social-icons d-flex gap-3 mb-3">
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
                    <CNavLink href="#">Download Hixgate</CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#">Hixgate Web</CNavLink>
                  </CNavItem>
                  <CNavItem>
                    <CNavLink href="#">Hixgate CLI</CNavLink>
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
          <CCol xs={12} className="text-center">
            <small>&copy; 2024 Hixgate, Inc.</small>
          </CCol>
        </CRow>
      </CContainer>
    </footer>
  )
  return (
    <div
      // style={bgStyle}
      className="font-sans"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.8)), url(${codebg})`,
        backgroundColor: 'black',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.9,
      }}
    >
      <Header />

      <div className="w-full ">
        <div className="flex flex-col md:flex-row h-92 items-center justify-center gap-8 p-4 w-5/6 m-auto">
          <Hero />
          <HowItWorks />
        </div>
        <KeyFeatures />

        <div className="flex flex-col align-middle justify-center m-auto min-h-32 items-center my-10">
          <FeaturedApps />
        </div>

        {/* <Footer /> */}
      </div>
    </div>
  )
}

export default LandingPageDark
