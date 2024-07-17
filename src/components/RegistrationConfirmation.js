import React from 'react'
import { CCard, CCardBody, CCardHeader, CButton } from '@coreui/react'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'

import IdentityVerification from '../../../components/IdentityVerification'
import RegistrationInfo from '../../../components/RegistrationInfo'

const RegistrationConfirmation = () => {
  const [signupError, setSignupError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [customError, setCustomError] = useState('')
  const navigate = useNavigate()

  // ------------------------- USING FRAPPE AUTH -------------------------
  const { isLoading } = useFrappeAuth()

  const signupHandler = () => {
    console.log('Signup Data: ', data)
    if (data.password !== data.confirmPassword) {
      setCustomError('Passwords do not match. Please try again!')
      return
    } else {
      // setCustomError("Passwords do not match. Please try again!");
    }
    setIsLogin(true)
    navigate('/login')

    reset()
  }

  return (
    <div className="lg:w-1/3 w-full lg:py-8 lg:px-8 py-4 px-2 m-4 text-gray-800">
      <h1 className="text-3xl tracking-wider text-gray-600 uppercase ">VERIFY YOUR DETAILS</h1>
      <form
        onSubmit={handleSubmit(signupHandler)}
        className="grid grid-cols-1 gap-2 mt-8 text-left"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="block mb-2 text-md text-gray-900 ">First Name</label>
            <input
              type="text"
              placeholder="John"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('firstName', { required: true })}
            />
            {errors.firstName && <p className="text-red-500 text-sm">First Name is required</p>}
          </div>
          <div>
            <label className="block mb-2 text-md text-gray-600 ">Last Name</label>
            <input
              type="text"
              placeholder="Snow"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('lastName', { required: true })}
            />
            {errors.lastName && <p className="text-red-500 text-sm">Last Name is required</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-8">
          <div>
            <label className="block mb-2 text-md text-gray-600 ">Email Address</label>
            <input
              type="email"
              placeholder="johnsnow@example.com"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('email', { required: true })}
            />
            {errors.email && <p className="text-red-500 text-sm">Email Address is required</p>}
          </div>
          <div>
            <label className="block mb-2 text-md text-gray-600 ">Phone Number</label>
            <input
              type="text"
              placeholder="XXX-XXXX-XXX"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('phoneNumber', { required: true })}
            />
            {errors.phoneNumber && <p className="text-red-500 text-sm">Phone Number is required</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-8">
          <div>
            <label className="block mb-2 text-md text-gray-600 ">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('password', { required: true })}
            />
            {errors.password && <p className="text-red-500 text-sm">Password is required</p>}
          </div>
          <div>
            <label className="block mb-2 text-md text-gray-600 ">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
              {...register('confirmPassword', { required: true })}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">Confirmation Password is required</p>
            )}
          </div>
        </div>
        {customError && <p className="text-red-500 text-sm w-full">{customError}</p>}
        {signupError && (
          <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
            {signupError.message}
          </CCallout>
        )}
        <button
          className="flex items-center justify-between w-full px-6 py-3 mt-4 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          disabled={isLoading}
          // onClick={signupHandler}
        >
          <span>Sign Up</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 rtl:-scale-x-100"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </form>
      <p className="mt-4 text-gray-500 dark:text-gray-400">
        Already have an account?
        <span className="text-blue-500 cursor-pointer" onClick={() => navigate('/login')}>
          Login
        </span>
      </p>
    </div>
  )
}

export default RegistrationConfirmation
