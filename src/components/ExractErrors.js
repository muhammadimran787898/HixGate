const extractUserError = (error) => {
  let errorMessage = 'An error occurred. Please try again.'

  if (error.response && error.response.data) {
    const errorData = error.response.data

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

export { extractUserError }
