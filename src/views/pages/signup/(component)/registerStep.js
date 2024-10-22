import React, { useState, useEffect } from 'react'
import IdentityVerification from './IdentityVerification'
import RegistrationInfo from './RegistrationInfo'
import OTPVerification from './OTPVerification'
import RegistrationConfirmation from './RegistrationConfirmation'
import RedirectToAfyangu from '../../../../components/RedirectToAfyangu'

export default function RegisterStep() {
  const [signupError, setSignupError] = useState('')
  const [userDataFromCR, setUserDataFromCR] = useState({
    first_name: 'Samantha',
    middle_name: 'Chumantha',
    last_name: 'Klamintha',
    email: 'britishsaman@mail.com',
    phoneNumber: '+254700562291',
    gender: 'Female',
    identification_type: 'National ID',
    identification_number: '12345678',
    birth_date: '1995-02-05',
    system: 'samantha system',
    organization: 'samantha org',
  })
  const [step, setStep] = useState(0)

  // Reset step when navigating away or forward/back in the browser
  // useEffect(() => {
  //   const handleBeforeUnload = () => {
  //     setStep(0)
  //   }
  //   window.addEventListener('beforeunload', handleBeforeUnload)
  //   return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload)
  //   }
  // }, [])

  const nextStep = () => {
    setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const StepforRegister = () => {
    switch (step) {
      case 0:
        return <RegistrationInfo onNext={nextStep} />
      case 1:
        return (
          <IdentityVerification
            onNext={nextStep}
            onPrev={prevStep}
            setUserDataFromCR={setUserDataFromCR}
            signupError={signupError}
            setSignupError={setSignupError}
            step={step}
            setStep={setStep}
          />
        )
      case 2:
        return (
          <OTPVerification
            onNext={nextStep}
            onPrev={prevStep}
            userDataFromCR={userDataFromCR}
            signupError={signupError}
            setSignupError={setSignupError}
            setStep={setStep}
          />
        )
      case 3:
        return (
          <RegistrationConfirmation
            userDataFromCR={userDataFromCR}
            setUserDataFromCR={setUserDataFromCR}
            signupError={signupError}
            setSignupError={setSignupError}
          />
        )
      case 4:
        return <RedirectToAfyangu />

      default:
        return null
    }
  }

  return <div>{StepforRegister()}</div>
}
