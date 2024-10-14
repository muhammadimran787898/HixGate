// Decrypt.js

// We'll use the subtle crypto API available in modern browsers
const subtle = window.crypto.subtle

export async function decryptRSA(encryptedBase64) {
  try {
    // Convert the base64 encoded string to an ArrayBuffer
    const encryptedBuffer = base64ToArrayBuffer(encryptedBase64)

    // Fetch the private key from an environment variable
    const privateKeyPEM = import.meta.env.VITE_PRIVATE_KEY_PEM
    if (!privateKeyPEM) {
      throw new Error('Private key not found in environment variables')
    }

    // Convert PEM to ArrayBuffer
    const privateKeyDER = pemToArrayBuffer(privateKeyPEM)

    // Import the private key
    const privateKey = await subtle.importKey(
      'pkcs8',
      privateKeyDER,
      {
        name: 'RSA-OAEP',
        hash: 'SHA-1',
      },
      false,
      ['decrypt'],
    )

    // Decrypt the message
    const decryptedBuffer = await subtle.decrypt(
      {
        name: 'RSA-OAEP',
      },
      privateKey,
      encryptedBuffer,
    )

    // Convert the decrypted ArrayBuffer to a string
    return new TextDecoder().decode(decryptedBuffer)
  } catch (error) {
    console.error('Decryption error:', error)
    return null
  }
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

// Helper function to convert PEM to ArrayBuffer
function pemToArrayBuffer(pem) {
  const b64 = pem
    .replace(/-{5}BEGIN PRIVATE KEY-{5}/, '')
    .replace(/-{5}END PRIVATE KEY-{5}/, '')
    .replace(/\n/g, '')
  return base64ToArrayBuffer(b64)
}

// export async function decryptRSA(encryptedBase64) {
//   try {
//     console.log('Starting decryption process')
//     console.log('Encrypted base64:', encryptedBase64)

//     const encryptedBuffer = base64ToArrayBuffer(encryptedBase64)
//     console.log('Encrypted buffer:', encryptedBuffer)

//     const privateKeyPEM = import.meta.env.VITE_PRIVATE_KEY_PEM
//     if (!privateKeyPEM) {
//       throw new Error('Private key not found in environment variables')
//     }
//     console.log('Private key PEM found')

//     const privateKeyDER = pemToArrayBuffer(privateKeyPEM)
//     console.log('Private key converted to DER')

//     const privateKey = await subtle.importKey(
//       'pkcs8',
//       privateKeyDER,
//       {
//         name: 'RSA-OAEP',
//         hash: 'SHA-256',
//       },
//       false,
//       ['decrypt'],
//     )
//     console.log('Private key imported successfully')

//     const decryptedBuffer = await subtle.decrypt(
//       {
//         name: 'RSA-OAEP',
//       },
//       privateKey,
//       encryptedBuffer,
//     )
//     console.log('Decryption operation completed')

//     const decryptedText = new TextDecoder().decode(decryptedBuffer)
//     console.log('Decrypted text:', decryptedText)

//     return decryptedText
//   } catch (error) {
//     console.error('Decryption error:', error)
//     console.error('Error details:', error.message)
//     console.error('Error stack:', error.stack)
//     return null
//   }
// }
// Example usage:
const encryptedBase64 =
  'c4SbxH6lqvanz/DRxqSiudtMqH/0KySxrAPGJ1hN+Vy2Gq1fx/xJ6HNp8YfscAO1dWtrCu0gvj2ffuBEcvVPhCpIr+2koFpMQONT4EWcDR1r8iVQClHFyfX96gRSJ6ryQl0K421ErhM71RMOPh9CxPcaNsA8kZ0iNBqIkHrY7YEpWretahLWHlokkj2EVr3qabHRTJktN8AXzWifEh46TQ7Ar41mR81pzNVntvyqZEA3igzj2hIgTxy8nlqS1cOg72AYvACeFmhYYeZ/eY49/sKom7ebxysUCYgazb/GPaqjkRlCgryyKP2JaGsJl4t1stNWCHr+lSTLYXaoQxmFAA=='
const privateKeyPEM = `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC/PcIQVHoQhe1G
uCJ0aBqkMleKJh+hOQeJeXqUFBvBhixwPnqFZ1/kktiLoWYT4Yg4y3y7tLgIbUEO
9Ech2XhSAhMm4/Ax3r0zvyc0vSzOz5M4YB/2wV+U1VDDpq6JVXfQT+H2+eAyYEdw
dt+tTyDuEgowhyBMlBReK00ve4VifegdsOhXcduCRlNxjVhORFXRktlIeVs4nYI0
rUtYKXm7CcWht+OkZwG2g4zHtlygjTkXnViQ0PHVKAfpDG+OvcZKWDIswwwMnNFW
ds7m+Kt6mrDN/bDCJ2S7NAJUaQmFJUrjG+ptrZNQpUgdTRRJ696kwhu0buvbj6tX
qTmbDVodAgMBAAECggEACDNDkIQGzeboPeQ5uf3CyAVOl/e62yTBDCXfhIejibX7
+X4nA8m4ehUf4EY17yajEDMNhgD2897iGhw4YUexb0Fz2nLjWEgW8H1DAZxrq5yJ
UV1cfC4I2q7A7VAcONBSOGZMfVTJRm+2xdLwaWk0s3CmQN7HxZuDOhHSQqB3H493
5qSc1KMPM21zs6MF1ai7OzGi8CWU7hRGz+qyU9sPIPjSU56QRWX2LnxtrkEBFGho
7DjurJwoTEbiZYbqH9XpipOWcgW+TqryGhyIok3ykc5Bi3H9ViEL1MPGDf1wLbYf
f3mbsNDub2w2LViBsYQvUN2qrUnbnZgCwtFq4DNrwwKBgQDfzwVLzfoS8lUZ02qM
YmdrbcuVdwIWQTSwOXhkt/azJ9TpwDzTDPMqFgbLZXDah6Qg5Nec6F2s3L6egrfr
4bQDSfiJSLVUvaPbPdxsLgm51AY+Ku0VvfG0zmAKMJJeyWVAzgy9Htx9uWFqBEEQ
TvUoyHYUE3de/kfmsFymXb3HTwKBgQDav43yRIRS/I//K57nnRpXNn/oe2gzbj4u
YeNkQpNHsCo4BDLwxYbb+VfcXNG1Kmb6DE/cpZDPBRaOwgWnyeHnCBrwi14rwTdq
JkVDQ0nPb4MPztGtRU9N85MrbzUa1K74R2V2PRJor3QQfCEhqTMITKcMO7lLLA2h
cdLZ0Hes0wKBgBtD7TE+9qg4PYXX67MOierchWDADtEHQJP3bGNYxgUtZRLVCJPt
j/IgnNNKmGUHAUfAmUPUSxU0D0TgR+fEp1l/OXgAE5cvQzcCYkgLk8O/wMLyF8/+
Q+PzAGA9apeBkYRDlem0SMhIPUXdHtANznAZe8kWVgSMldXUxnS+FtChAoGALUig
WvniJsfQC3P9RldYf5txqS/650K4LqPnDfdWQ+3tH4GHBh7uBxW8IYs5gnaPsM3h
rny72I9mFxGFWDHLySb9ZLSFPyuVjCz2A7GnUwDzsc8Pyv3hJ/L3kXNJHA/RVOZ6
05pa+D7yGQOJXE2Jmfs8TaUDe9NX0wccLikgzS8CgYEAner1UwPApAcs8h5mg5+0
qfSKVWocjyq/N4PpHL9Rrtv4z+S2X4i9bmOG5sq1Lrq8Fo5w46cOnYgsGK0/zhhf
toygt4m9bIOpwQOmn/ylz8d3O9vCqR/VaBAV4kBCaBCNVIqCIJbvZlCL3Pkm+4vW
VSqckgx6QqfnwkkA431OoI8=
-----END PRIVATE KEY-----`

// try {
//   const decryptedText = decryptRSA(encryptedBase64, privateKeyPEM)
//   console.log('Decrypted text:', decryptedText)
// } catch (error) {
//   console.error('Decryption failed:', error)
// }
