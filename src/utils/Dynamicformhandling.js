import React, { useState } from 'react'
<<<<<<< HEAD
import IdentityVerification from '../components/IdentityVerification'
import RegistrationInfo from '../components/RegistrationInfo'
import OTPVerification from '../components/OTPVerification'
import RegistrationConfirmation from '../components/RegistrationConfirmation'
import RedirectToAfyangu from '../../../components/RedirectToAfyangu'
=======
import IdentityVerification from '../views/pages/signup/(component)/IdentityVerification'
import RegistrationInfo from '../components/RegistrationInfo'
import OTPVerification from '../views/pages/signup/(component)/OTPVerification'
import RegistrationConfirmation from '../views/pages/signup/(component)/RegistrationConfirmation'
import RedirectToAfyangu from '../components/RedirectToAfyangu'
>>>>>>> 893b5a1 (optimization & enhanced)
import IdentityVerificationPassword from '../components/IdentityVerificationPassword'
import OTPVerificationPassword from '../components/OTPVerificationPassword'
import ResetPasswordPage from '../components/ResetPasswordPage'

<<<<<<< HEAD
const DynamicProcess = ({ flowType, data }) => {
=======
const DynamicProcess = ({ flowType, data, setUserDataFromCR }) => {
>>>>>>> 893b5a1 (optimization & enhanced)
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
<<<<<<< HEAD
      <IdentityVerification
        key="signup-step-1" //
        onNext={nextStep}
        setUserDataFromCR={setSignupUserData} // Set data for Sign Up flow
=======
      <RegistrationInfo key="signup-step-0" onNext={nextStep} />,
      <IdentityVerification
        key="signup-step-1" //
        onNext={nextStep}
        setUserDataFromCR={setUserDataFromCR} // Set data for Sign Up flow
>>>>>>> 893b5a1 (optimization & enhanced)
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
