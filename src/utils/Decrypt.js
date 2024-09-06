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
        hash: 'SHA-256',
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

// Example usage:
const encryptedBase64 =
  'plNpiRSDwEAwEXQiz/MEgrjJoOnKkOnwwDJuaKAFocZP3nWzQkF34x47BUBn/UjlFfOp3GDElN3Z/QkEGFbOHdUnf7iiXTt3ml1zcuoILIytmZZtD36RTpfZXA9Jda5TDIMWSoVp8reVJsx8WEyOg1PzJAlsXbyimjWdiVW9KgCzfUZPrMJX7h3RKLZqI8KTPtEgdLYT4kaB9ZTnR5PofyNlqPfTX5kP9z/Ss/Mbh+STZDAwesVnDmvs/3WXXW/LHPyaE0jRnf0lPI+mGMx8DF5HdiS4IB9KRk3hXgg9cKXKh97hXepXJAT7RvSJB+/vdrpops6vxHjbOOwS71SwuQ=='
const privateKeyPEM = `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDUsly/UpwvwE/X
NjUOqBILbz1Qb3B0vSTxuxkuzX8bHyu+aRI0dDkhlfychuLv45jc/tQKsoVw299R
c/ErWpYhYRG8ZwbhHKZTySsVT0reA+XFtVpt1cZn+5c87x0ETFPxYez630gdzZWR
uBSAvwPBk6ZYl2z/hfOW34IeaEOgnf8VbQuMhX0IwU/bSns+Wot1zNT4bXQrpYDl
mCpWTw8qZI0IiSvLq7KdSYymHAIuqjo670onQ1vZCV55IZJJVXQljZIKyWQ1cdZA
d1Ft1/YjYWsa1IJJFoXXIAj574H/H4oXylD7oF+/0QLJMMkELdBwFlw4ilCB8hyC
kTCHUBnzAgMBAAECggEAIBezf9i2oUvaoCXZNpdsdZY4wai25p5dcy3gXFv8WDrJ
TmcrLIf20NcBMRr3JewI9htrIhwSn1dFqFQeqQR3j5zGYM+IzbGVdSHu4r2+laYv
5rd46Aav86OWC8cmcS4VImA8shO7nWeWMFD+ovhvWCdvm4FpnFp5SSP7TZw8zACU
Y7qMcx1LKa1ZSG6OAsjBVBMxh8PvctDqoFyaE5nYmWjbLyGyniSleDyRaasD+yLZ
X8/nhQ/MF9i8I5UuIkieZmgLNBJ8LTSaKiRV6mr+UVQCEzsLyoMRVI0dOQL8p88Z
8r7rEO0Opl/Od2tkVY/Yj0Mnptpx8IReqVzMmVPEKQKBgQD20ZLur0DHNRpKR280
aGUBQhG+IoMxcOsOCcdsJ3nR1K3ZXVd3vleJ3v1gxGVwJOd+OuIzqfOR5fVTnhnF
CWTC9+nh1SdAv7PZ2wrKM2zXQx0RmJx+18nTdDH17R6AYYc7jf6TjFp+FvULuQTO
AC4Dkg6PcbAEU3ZmrzY84wDP2wKBgQDcm9liHL24OOPFQ0uVS6ewks5s4Kw2hDKF
kabEGy97dgLMku01W2pAkF6+HuCBmEuK7+Bemm2fHO6HtVddbLVF2y979pOfGWcr
8oRiFZgb50mORsnKu2I24ataLQeJVEjZC+psQ8ou+lT8Wf85tMnHylLadW4t0K49
g9bbGJrlyQKBgQDnJOdkjk2tAYcobvOu8eE9p2E0Xd/dKnGHCRNwrxt/rZxOBwNG
CcSzQliqCeMxfe4pof17ArsvNFtmvpZFl4F8sW2f593F3oIREPhu2nAgvCJ5+yD8
DRxe4d9z/2dkNXHPDTCPf46zrM4590CPp01wXJU0MvTzaDJnAclahgCZpwKBgGqF
woCyehVjOvA8X1m2j0EekhhWoDEuwipmuwzER7goso9PfsSd4H9OdsD8rdFF1WxA
CaoEjVwgHzleIdJVtG4HuTT1SjCvlnbNAolN/gWzN3xAyB1hP7paW2AOkC4KiaZs
L4SZcx4d+D1lw2x81FXpZvpfa5Upx4iiiXN/vQOpAoGAI8mJevZyjftTzjV/uWgY
HPiMLdNNXTNDNZ/ysA+YqCuMxQyjelLpEkdRtIf1xSVT6b2K7s4QJSDijQQrETL9
t1gpvw9GwP+aojN7IebT6WXmiopANDQSYdfLGw5683XYjgRv/pW2WR31HaNyCxIf
xcZteCCTifG9IrnzfP3hY3o=
-----END PRIVATE KEY-----`

try {
  const decryptedText = decryptRSA(encryptedBase64, privateKeyPEM)
  // console.log('Decrypted text:', decryptedText)
} catch (error) {
  // console.error('Decryption failed:', error)
}
