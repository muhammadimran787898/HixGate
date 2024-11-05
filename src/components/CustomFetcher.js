// fetcher.js
import axios from 'axios'
import { generateJWT } from '@src/utils/JWTGenerator'

const encodedCredentials = btoa(
  `${import.meta.env.VITE_CR_USERNAME}:${import.meta.env.VITE_CR_PASSWORD}`,
)

const CustomFetcher = async (url, token, data) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      // Authorization: `Bearer ${await generateJWT()}`,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = new Error('An error occurred while fetching the data.')
    error.info = await response.json()
    error.status = response.status
    throw error
  }

  return response.json()
}

const fetcher = async (url, method = 'POST', body) => {
  const response = await axios({
    method,
    url,
    data: body,
    headers: {
      'Content-Type': 'application/json',
      // Authorization: `Basic ${encodedCredentials}`,
      Authorization: `Bearer ${await generateJWT()}`,

    },
  })
  return response.data
}

export { fetcher, CustomFetcher }
