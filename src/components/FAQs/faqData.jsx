import React from 'react'
import { Key, Shield, Lock, RefreshCw, KeyRound, BadgePlus } from 'lucide-react'
import CodeSnippet from './CodeSnippet'
import { codeSnippets } from './CodeSnippets'

// FAQ Data
export const faqData = [
  {
    id: 1,
    question: 'How do I use the credentials available on the credentials page?',
    icon: Key,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <div className="space-y-2">
        <p>Your credentials package contains the following:</p>
        {/* <br /> */}
        <p>1. Agent: Your unique agent identifier</p>
        <p>2. Username & Password: For Basic Auth authentication</p>
        <p>3. Consumer Key: Required as a parameter in token requests</p>
        <p className="mt-2 mb-2">
          These credentials will be used to{' '}
          <strong>
            generate a token which will be used to authenticate all other API requests requests
          </strong>
        </p>
      </div>
    ),
  },
  {
    id: 2,
    question: 'How do I generate a token?',
    icon: KeyRound,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <div className="space-y-2">
        <p>To generate a token:</p>
        <p>
          1. Make a call to the <strong>Generate Token</strong> API
        </p>
        <p>
          2. Use the username and password <strong>(Basic Auth)</strong> to authenticate this
          request
        </p>
        <p>3. Include your Consumer Key as a query parameter</p>
        <p>
          4. Use the token to authenticate other API requests{' '}
          <strong>(Bearer Token Authentication)</strong>{' '}
        </p>
        <p>
          5. The tokens expire every <strong>20 seconds</strong>{' '}
        </p>
        <CodeSnippet snippets={codeSnippets.obtainJWTTokenSnippet} />
      </div>
    ),
  },
  {
    id: 3,
    question: 'Can I generate my own token?',
    icon: BadgePlus,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <div className="space-y-2">
        <p>
          Yes. You can generate your own authentication token with the Key and Secret provided in
          the credentials
        </p>
        <br />
        <p>1. Below is a code snippet that demonstrates how to generate your token </p>
        <p>
          2.Replace the <code className="bg-gray-100 px-1 rounded">key</code> and{' '}
          <code className="bg-gray-100 px-1 rounded">secret</code> values with those provided to you{' '}
        </p>
        <p>3. Use the generated token in the Authorization header for your API requests</p>

        <CodeSnippet snippets={codeSnippets.selfGenerateJWTToken} />
      </div>
    ),
  },
  {
    id: 4,
    question: 'How do I use the token in API requests?',
    icon: RefreshCw,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <div className="space-y-2">
        <p>To use your token:</p>
        <p>1. Add it to the Authorization header</p>
        <p>2. Include it in all API requests</p>
        <p>
          3. Remember this token expires every 20 seconds, so you may need to generate a new token
          for every API request
        </p>
        <CodeSnippet snippets={codeSnippets.usingJWTTokenSnippets} />
      </div>
    ),
  },
  {
    id: 5,
    question: 'How do I decrypt API response data?',
    icon: Lock,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <div className="space-y-2">
        <p>Our API responses are encrypted for security. To decrypt the data:</p>
        <p>1. Utilize our decryption utility below</p>
        <p>2. Pass the encrypted response as input as well as your private key for decryption</p>
        <p>4. The decrypted data will be returned in JSON format</p>
        <CodeSnippet snippets={codeSnippets.decryptionSnippets} />
      </div>
    ),
  },
  {
    id: 6,
    question: 'How do I generate an encrypted PIN?',
    icon: Shield,
    iconClassName: 'text-[#0047AB]',
    answer: (
      <>
        <ol className="space-y-2 mb-4">
          <li>1. Generate a random 4 digit PIN</li>
          <li>2. Retrieve our public key provided </li>
          <li>3. Use the encryption utility below with your generated PIN and the public key</li>
          <li>4. Include the encrypted PIN in your API requests</li>
        </ol>
        <CodeSnippet snippets={codeSnippets.pinEncryptionSnippets} />
      </>
    ),
  },
]
