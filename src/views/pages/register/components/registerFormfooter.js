import React from 'react'
import { CCardFooter } from '@coreui/react'

export default function RegisterFormfooter() {
  return (
    <div>
      <CCardFooter className="text-center border-transparent bg-gray-100">
        <p className="text-gray-600">
          Already have an account?{' '}
          <span className="text-blue-600 cursor-pointer">
            <link href="/login">Sign In</link>
          </span>
        </p>
      </CCardFooter>
    </div>
  )
}
