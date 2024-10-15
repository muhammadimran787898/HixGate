import React, { useState } from 'react'
import IdentityVerification from '../components/IdentityVerification'
import RegistrationInfo from '../components/RegistrationInfo'
import OTPVerification from '../components/OTPVerification'
import RegistrationConfirmation from '../components/RegistrationConfirmation'
import RedirectToAfyangu from '../../../components/RedirectToAfyangu'
import IdentityVerificationPassword from '../components/IdentityVerificationPassword'
import OTPVerificationPassword from '../components/OTPVerificationPassword'
import ResetPasswordPage from '../components/ResetPasswordPage'

const DynamicProcess = ({ flowType, data }) => {
  const [step, setStep] = useState(0)

  // If data is provided, initialize it based on the flow type
  const [signupUserData, setSignupUserData] = useState(flowType === 'signup' ? data : null)
  const [forgotPasswordUserData, setForgotPasswordUserData] = useState(
    flowType === 'forgotPassword' ? data : null,
  )

  const [error, setError] = useState('')

  // Move to next step
  const nextStep = () => setStep((prevStep) => prevStep + 1)

  // Move to previous step
  const prevStep = () => setStep((prevStep) => (prevStep > 0 ? prevStep - 1 : 0))

  // Define dynamic step mappings for each flow
  const stepConfigs = {
    signup: [
      <IdentityVerification
        key="signup-step-1" //
        onNext={nextStep}
        setUserDataFromCR={setSignupUserData} // Set data for Sign Up flow
        userDataFromCR={signupUserData} // Pass data for Sign Up flow
        error={error}
        setError={setError}
      />,
      <OTPVerification
        key="signup-step-2" //
        onNext={nextStep}
        onPrev={prevStep}
        userDataFromCR={signupUserData} // Pass data for Sign Up flow
        error={error}
        setError={setError}
      />,
      <RegistrationConfirmation
        key="signup-step-3" //
        userDataFromCR={signupUserData} // Pass data for Sign Up flow
        setUserDataFromCR={setSignupUserData} // Set data for Sign Up flow
        error={error}
        setError={setError}
      />,
      <RedirectToAfyangu key="signup-step-4" />, //
    ],
    forgotPassword: [
      <IdentityVerificationPassword
        key="forgotPassword-step-1"
        onNext={nextStep}
        onPrev={prevStep}
        setUserDataFromCR={setUserDataFromCR}
        forgotPasswordError={forgotPasswordError}
        setForgotPasswordError={setForgotPasswordError}
        step={step}
        setStep={setStep}
      />,
      <OTPVerificationPassword
        key="forgotPassword-step-2"
        onNext={nextStep}
        onPrev={prevStep}
        userDataFromCR={userDataFromCR}
        forgotPasswordError={forgotPasswordError}
        setForgotPasswordError={setForgotPasswordError}
      />,
      <ResetPasswordPage
        key="forgotPassword-step-3" //
        onNext={nextStep}
        onPrev={prevStep}
        userDataFromCR={userDataFromCR}
        forgotPasswordError={forgotPasswordError}
        setForgotPasswordError={setForgotPasswordError}
      />,
      <RedirectToAfyangu key="forgotPassword-step-4" />, //
    ],
  }

  // Get steps based on flow type
  const steps = stepConfigs[flowType] || []

  return <div>{steps[step] || <RedirectToAfyangu />}</div>
}

export default DynamicProcess
