import React from 'react'
import { CCardFooter } from '@coreui/react'
<<<<<<< HEAD
=======
import { Link } from 'react-router-dom'
>>>>>>> 893b5a1 (optimization & enhanced)

export default function RegisterFormfooter() {
  return (
    <div>
      <CCardFooter className="text-center border-transparent bg-gray-100">
        <p className="text-gray-600">
          Already have an account?{' '}
          <span className="text-blue-600 cursor-pointer">
<<<<<<< HEAD
            <link href="/login">Sign In</link>
=======
            <Link href="/login" className="mx-2 taxt-base">
              Sign In
            </Link>
>>>>>>> 893b5a1 (optimization & enhanced)
          </span>
        </p>
      </CCardFooter>
    </div>
  )
}
