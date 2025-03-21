const extractUserError = (error) => {
  let errorMessage = 'An error occurred. Please try again.'

  if (error.response && error.response.data) {
    const errorData = error.response.data

    // Check for DuplicateEntryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('DuplicateEntryError')) {
      return 'This record already exists.'
    }

    // Check for MandatoryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('MandatoryError')) {
      return 'Some required information is missing. Please provide it to proceed.'
    }

    if (errorData._server_messages) {
      try {
        const serverMessages = JSON.parse(errorData._server_messages)

        if (Array.isArray(serverMessages) && serverMessages.length > 0) {
          const serverMessageObject = JSON.parse(serverMessages[0])

          if (serverMessageObject.message) {
            errorMessage = serverMessageObject.message
          }
        }
      } catch (parseError) {
        console.error('Error parsing server messages:', parseError)
      }
    } else if (errorData.exception) {
      errorMessage = errorData.exception
    }
  }

  return errorMessage
}

const extractResponseError = (error) => {
  let errorMessage = 'An error occurred. Please try again.'

  if (error.response && error.response.data) {
    const errorData = error.response.data

    // Check for DuplicateEntryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('DuplicateEntryError')) {
      return 'This record already exists.'
    }

    // Check for MandatoryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('MandatoryError')) {
      if (errorData.exception.includes('industry')) {
        return 'Industry is missing. Please provide it to proceed.'
      }
      if (errorData.exception.includes('county')) {
        return 'County is missing. Please provide it to proceed.'
      }
      if (errorData.exception.includes('sub_county')) {
        return 'Sub County is missing. Please provide it to proceed.'
      }
      if (errorData.exception.includes('physical_address')) {
        return 'Physical Address is missing. Please provide it to proceed.'
      }
      if (errorData.exception.includes('contact_name')) {
        return 'Full Name is missing. Please provide it to proceed.'
      }
      if (errorData.exception.includes('telephone_no')) {
        return 'Phone Number is missing. Please provide it to proceed.'
      }

      return 'Some required information is missing. Please provide it to proceed.'
    }

    // Check for MandatoryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('ValidationError')) {
      return 'Some required information  is missing or incorrect. Please provide it to proceed.'
    }

    if (errorData.exc_type && errorData.exc_type.includes('InvalidPhoneNumberError')) {
      return 'Please select a country code for field telephone_no'
    }

    if (errorData._server_messages) {
      try {
        const serverMessages = JSON.parse(errorData._server_messages)

        if (Array.isArray(serverMessages) && serverMessages.length > 0) {
          const serverMessageObject = JSON.parse(serverMessages[0])

          if (serverMessageObject.message) {
            errorMessage = serverMessageObject.message
          }
        }
      } catch (parseError) {
        console.error('Error parsing server messages:', parseError)
      }
    } else if (errorData.exception) {
      errorMessage = errorData.exception
    } else if (errorData.message) {
      errorMessage = errorData.message
    }
  } else if (error.message) {
    errorMessage = error.message
  } else if (error.status) {
    errorMessage = `Request failed with status code ${error.status}`
  }

  console.log('should not be there')
  return errorMessage
}

const extractLoginError = (error) => {
  let userError = ''
  if (error.exception && error.exception.includes('Your account has been locked')) {
    const durationMatch = error.exception.match(/will resume after (\d+) seconds/)
    const duration = durationMatch ? durationMatch[1] : '60'

    userError =
      'Your account has been temporarily locked due to multiple failed login attempts. Please contact your administrator.'
    return userError
  }

  if (error.message.includes('Invalid login credentials')) {
    userError = `Invalid login credentials`
    return userError
  }
}

function extractDuplicateError(errorObject) {
  // Check if the status code is 417 (Expectation Failed)
  if (errorObject.status === 417) {
    try {
      // Parse the data string to get the request body
      const requestBody = JSON.parse(errorObject.config.data)

      // Define the fields to check for duplicates
      const fieldsToCheck = ['email', 'phoneNumber', 'identification_number']

      // Check each field for potential duplicates
      for (const field of fieldsToCheck) {
        if (requestBody[field]) {
          return {
            isDuplicate: true,
            field: field,
            value: requestBody[field],
          }
        }
      }
    } catch (error) {
      console.error('Error parsing request data:', error)
    }
  }

  // If no duplicate is found or status is not 417
  return {
    isDuplicate: false,
    message: 'No duplicate error found or error is not related to duplicates.',
  }
}

const extractApiError = (error) => {
  if (error.response) {
    if (error.response.status === 401) {
      return 'Unauthorized access - please check your basic auth credentials.'
    }
    return (
      error.response.data.message || `An error occurred with status code ${error.response.status}`
    )
  } else if (error.request) {
    return 'Network error - please check your connection or try again later.'
  }
  return 'An unexpected error occurred. Please try again.'
}

export {
  extractUserError,
  extractResponseError,
  extractLoginError,
  extractDuplicateError,
  extractApiError,
}
