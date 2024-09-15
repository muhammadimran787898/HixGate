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
      return 'Some required information is missing. Please provide it to proceed.'
    }

    // Check for MandatoryError in exc_type
    if (errorData.exc_type && errorData.exc_type.includes('ValidationError')) {
      return 'Some required information  is missing or incorrect. Please provide it to proceed.'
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

export { extractUserError, extractResponseError, extractLoginError }
