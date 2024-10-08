import * as jose from 'jose'

export async function generateJWT() {
  const isDevelopment = import.meta.env.VITE_MODE === 'development'

  const key = isDevelopment
    ? import.meta.env.VITE_HIXGATE_CONSUMER_KEY_UAT
    : import.meta.env.VITE_HIXGATE_CONSUMER_KEY_PROD

  const secret = isDevelopment
    ? import.meta.env.VITE_HIXGATE_CONSUMER_SECRET_UAT
    : import.meta.env.VITE_HIXGATE_CONSUMER_SECRET_PROD

  if (!key || !secret) {
    throw new Error('Sorry, key or secret not found!')
  }

  const now = Math.floor(Date.now() / 1000) // Current time in seconds

  const payload = {
    key: key,
    iat: now,
    exp: now + 2000, // Expiry period
  }

  try {
    // Convert the secret to a Uint8Array
    const secretBytes = new TextEncoder().encode(secret)

    // Create a JWT
    const token = await new jose.SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .sign(secretBytes)

    // console.log(`Generated JWT: ${token}`)
    return token
  } catch (error) {
    console.error('Error generating JWT:', error)
    throw error
  }
}
