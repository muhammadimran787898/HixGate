import { CCard, CCardBody, CCardText, CCardTitle, CCol, CContainer, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import Stepper from 'react-stepper-horizontal'
import lights from '../../../../src/assets/images/whitebg.png'
const steps = [
  {
    title: 'Register your facility',
    image: lights,
    icon: 'register-svgrepo-com.svg',
    description: 'Quick and easy registration process for your healthcare facility.',
  },
  {
    title: 'Obtain API credentials',
    icon: 'lock-password-unlocked-svgrepo-com.svg',
    image: lights,
    description: 'Secure API credentials for safe and authorized access.',
  },
  {
    title: 'Integrate with your existing systems',
    icon: 'plug-connect-svgrepo-com.svg',
    image: lights,
    description: 'Seamless integration with your current healthcare management systems.',
  },
  {
    title: 'Access multiple registries and services',
    icon: 'data-collection-svgrepo-com.svg',
    image: lights,
    description: 'Gain access to a wide range of healthcare registries and services.',
  },
]

const StepCard = ({ step, index }) => (
  <CCard
    className="min-h-64 shadow-sm hover-shadow transition-all duration-300 border-[#096BB0] overflow-hidden"
    style={{
      backgroundImage: `url(${step.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    <div className="bg-black bg-opacity-50 min-h-64">
      <CCardBody className="d-flex flex-column align-items-center text-center text-white h-full">
        <div className="rounded-circle bg-light p-3 mb-3">
          <img src={`/${step.icon}`} alt={step.title} className="w-12 h-12" />
        </div>
        <CCardTitle className="h5 mb-3 text-white">
          {index + 1}. {step.title}
        </CCardTitle>
        <CCardText className="text-white">{step.description}</CCardText>
      </CCardBody>
    </div>
  </CCard>
)

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prevStep) => (prevStep + 1) % steps.length)
    }, 2500)

    return () => clearInterval(timer)
  }, [steps.length])
  return (
    <CContainer className="mb-5 bg-white" data-coreui-theme="light">
      <Stepper
        steps={steps.map((step) => ({ title: step.title }))}
        activeStep={activeStep}
        activeColor="#096BB0"
        completeColor="#55A040"
        activeTitleColor="#096BB0"
        completeTitleColor="#07591c"
        lineMarginOffset={0}
      />
      <CRow className="justify-content-center mt-5">
        <CCol xs={12} md={8} lg={8}>
          <StepCard step={steps[activeStep]} index={activeStep} />
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default HowItWorks
