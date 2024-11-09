// export const baseURL = `${process.env.PUBLIC_API_ADDRESS}`

import { generateJWT } from '@src/utils/JWTGenerator'

export const fetcher = async (url, options) => {
  const { method = 'GET', data, token, formData } = options || {}
  const reqOptions = {
    method,
    headers: {
      Authorization: `Bearer ${await generateJWT()}`,
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  }

  // Handle FormData or JSON data
  if (formData) {
    reqOptions.body = formData
    // No need to set Content-Type for FormData, the browser sets it automatically
  } else if (data) {
    reqOptions.headers['Content-Type'] = 'application/json'
    reqOptions.body = JSON.stringify(data)
  }

  try {
    // Make the fetch request
    let response = await fetch(`${url}`, reqOptions)
    console.log('From Fetcher ===>>>', response)

    // Try parsing the response as JSON
    let res = await response.json()
    return res
  } catch (error) {
    console.error('Fetch Error:', error)
    return { error }
  }
}
