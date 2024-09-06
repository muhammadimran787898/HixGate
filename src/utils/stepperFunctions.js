const handleSendOtp = async () => {
  const data = {
    phone: orgDataFromHealthPro.phoneNumber,
  }

  try {
    const response = await fetcher(
      // `${import.meta.env.VITE_CR_BASE_URL}/tiberbu-send-otp`,
      'http://localhost:3001/api/tiberbu-send-otp',
      'POST',
      data,
    )
    // console.log('Response:', response)
    toastNotification('OTP Sent successfully', 'success')
    setOTPRecord(response.message.otp_record)
    setOtpSent(true)
  } catch (error) {
    // console.error('Error fetching data:', error)
    const errorMessage = extractUserError(error)
    // setSignupError(errorMessage)
  }
}

const handleVerifyOtp = async () => {
  const otp = otpDigits.join('')
  const otpVerificationData = {
    otp_record: otp_record,
    otp: otp,
  }
  try {
    const response = await fetcher(
      // `${import.meta.env.VITE_CR_BASE_URL}/tiberbu-validate-otp`,
      'http://localhost:3001/api/tiberbu-validate-otp',
      'POST',
      otpVerificationData,
    )
    // console.log('OTP Verify Response:', response)
    if (response.message.status == 'Valid') {
      toastNotification('OTP Verification Successful', 'success')
      handleNext()
    }
  } catch (error) {
    // console.error('Failed to verify OTP:', error)
    const errorMessage = extractUserError(error)
    // setSignupError(errorMessage)
  }
}
const organizationSearchHandler = () => {
  // console.log('organization Search Function')
}

const otpVerificationHandler = () => {
  // console.log('OTP Verification Function')
}

const entityDetailsHandler = () => {
  // console.log('Entity Details Function')
}

const confirmationHandler = () => {
  // console.log('Confirmation Function')
}

export {
  organizationSearchHandler,
  otpVerificationHandler,
  entityDetailsHandler,
  confirmationHandler,
}
