import React, { useCallback, useEffect, useMemo, useState } from 'react'
import IdentityVerificationPassword from './IdentityVerificationPassword'
import OTPVerificationPassword from './OTPVerificationPassword'
import ResetPasswordPage from './ResetPasswordPage'
import RedirectToAfyangu from '@src/components/RedirectToAfyangu'

export default function ForgotStep() {
  const [forgotPasswordError, setForgotPasswordError] = useState('')

  const [userDataFromCR, setUserDataFromCR] = useState({
    first_name: '',
    middle_name: '',
    last_name: '',
    email: '',
    phoneNumber: '',
    gender: '',
    identification_type: 'National ID',
    identification_number: '',
    birth_date: '',
  })
  const [step, setStep] = useState(0)
  useEffect(() => {
    const handleBeforeUnload = () => {
      setStep(0)
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  const nextStep = useCallback(() => {
    setStep(step + 1)
  }, [step])

  const prevStep = useCallback(() => {
    if (step > 0) {
      setStep(step - 1)
    }
  }, [step])

  const renderStep = useMemo(() => {
    switch (step) {
      case 0:
        return (
          <IdentityVerificationPassword
            onNext={nextStep}
            onPrev={prevStep}
            setUserDataFromCR={setUserDataFromCR}
            forgotPasswordError={forgotPasswordError}
            setForgotPasswordError={setForgotPasswordError}
            step={step}
            setStep={setStep}
          />
        )
      case 1:
        return (
          <OTPVerificationPassword
            onNext={nextStep}
            onPrev={prevStep}
            userDataFromCR={userDataFromCR}
            forgotPasswordError={forgotPasswordError}
            setForgotPasswordError={setForgotPasswordError}
          />
        )
      case 2:
        return (
          <ResetPasswordPage
            onNext={nextStep}
            onPrev={prevStep}
            userDataFromCR={userDataFromCR}
            forgotPasswordError={forgotPasswordError}
            setForgotPasswordError={setForgotPasswordError}
          />
        )
      case 3:
        return <RedirectToAfyangu />

      default:
        return null
    }
  }, [step, forgotPasswordError, userDataFromCR, setStep, nextStep, prevStep])

  return <div>{renderStep}</div>
}
