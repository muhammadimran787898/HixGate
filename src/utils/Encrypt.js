// Encrypt.js

// We'll use the subtle crypto API available in modern browsers
const subtle = window.crypto.subtle

export async function encryptRSA(message) {
  try {
    // Fetch the public key from an environment variable
    const publicKeyPEM = import.meta.env.VITE_PUBLIC_KEY_PEM
    if (!publicKeyPEM) {
      throw new Error('Public key not found in environment variables')
    }

    // Convert PEM to ArrayBuffer
    const publicKeyDER = pemToArrayBuffer(publicKeyPEM)

    // Import the public key
    const publicKey = await subtle.importKey(
      'spki',
      publicKeyDER,
      {
        name: 'RSA-OAEP',
        hash: 'SHA-1',
      },
      false,
      ['encrypt'],
    )

    // Convert the message to an ArrayBuffer
    const messageBuffer = new TextEncoder().encode(message)

    // Encrypt the message
    const encryptedBuffer = await subtle.encrypt(
      {
        name: 'RSA-OAEP',
      },
      publicKey,
      messageBuffer,
    )

    // Convert the encrypted ArrayBuffer to a base64 string
    return arrayBufferToBase64(encryptedBuffer)
  } catch (error) {
    console.error('Encryption error:', error)
    return null
  }
}

// Helper function to convert ArrayBuffer to base64
function arrayBufferToBase64(buffer) {
  const binary = String.fromCharCode.apply(null, new Uint8Array(buffer))
  return window.btoa(binary)
}

// Helper function to convert PEM to ArrayBuffer
function pemToArrayBuffer(pem) {
  const b64 = pem
    .replace(/-{5}BEGIN PUBLIC KEY-{5}/, '')
    .replace(/-{5}END PUBLIC KEY-{5}/, '')
    .replace(/\n/g, '')
  return base64ToArrayBuffer(b64)
}

// Helper function to convert base64 to ArrayBuffer
function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64)
  const bytes = new Uint8Array(binaryString.length)
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i)
  }
  return bytes.buffer
}
