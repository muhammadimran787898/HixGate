import * as jose from 'jose'

export async function generateJWT() {
  const key = import.meta.env.VITE_HIXGATE_CONSUMER_KEY
  const secret = import.meta.env.VITE_HIXGATE_CONSUMER_SECRET

  if (!key || !secret) {
    throw new Error('Sorry, key or secret not found!')
  }

  const now = Math.floor(Date.now() / 1000) // Current time in seconds

  const payload = {
    key: key,
    iat: now,
    exp: now + 200, // Expires 40 seconds from now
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
