export async function decryptPIIData(combinedBase64, privateKeyPem) {
  try {
    // Decode the combined base64 string
    const decodedStr = window.atob(combinedBase64)
    const [encryptedAesKey, encryptedIv, encryptedData] = decodedStr.split(':')

    // Import RSA private key
    const privateKey = await importPrivateKey(privateKeyPem)

    // Decrypt AES key and IV using RSA
    const aesKeyBase64 = await decryptRSA(encryptedAesKey, privateKey)
    const ivBase64 = await decryptRSA(encryptedIv, privateKey)

    // Convert decrypted base64 AES key and IV to ArrayBuffer
    const aesKey = await window.crypto.subtle.importKey(
      'raw',
      base64ToArrayBuffer(aesKeyBase64),
      { name: 'AES-CBC' },
      false,
      ['decrypt'],
    )
    const iv = base64ToArrayBuffer(ivBase64)

    // Decrypt the actual data using AES
    const encryptedDataBuffer = base64ToArrayBuffer(encryptedData)
    const decryptedData = await window.crypto.subtle.decrypt(
      {
        name: 'AES-CBC',
        iv: iv,
      },
      aesKey,
      encryptedDataBuffer,
    )

    // Convert to string and parse JSON
    const decoder = new TextDecoder()
    const jsonString = decoder.decode(decryptedData)
    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Decryption failed:', error)
    throw error
  }
}

function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64)
  const bytes = new Uint8Array(binaryString.length)
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i)
  }
  return bytes.buffer
}

async function importPrivateKey(pemKey) {
  const pemContents = pemKey
    .replace('-----BEGIN PRIVATE KEY-----', '')
    .replace('-----END PRIVATE KEY-----', '')
    .replace(/\n/g, '')

  const binaryKey = base64ToArrayBuffer(pemContents)
  return await window.crypto.subtle.importKey(
    'pkcs8',
    binaryKey,
    {
      name: 'RSA-OAEP',
      hash: 'SHA-1',
    },
    false,
    ['decrypt'],
  )
}

async function decryptRSA(encryptedBase64, privateKey) {
  const encryptedData = base64ToArrayBuffer(encryptedBase64)
  const decryptedData = await window.crypto.subtle.decrypt(
    {
      name: 'RSA-OAEP',
    },
    privateKey,
    encryptedData,
  )
  return new TextDecoder().decode(decryptedData)
}
