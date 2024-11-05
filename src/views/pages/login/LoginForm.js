import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAtomValue, useSetAtom } from 'jotai'
import { isLoggedInAtom, loggedInUserAtom } from '@src/state/atoms/authAtoms'
import { useFrappeAuth } from 'frappe-react-sdk'
import { CCallout } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'

import PasswordToggleButton from '../../../components/PasswordToggleButton'

const LoginForm = () => {
  const [loginError, setLoginError] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [customError, setCustomError] = useState('')
  const navigate = useNavigate()

  const isLoggedIn = useAtomValue(isLoggedInAtom)

  const setLoggedInUser = useSetAtom(loggedInUserAtom)
  const setisLoggedInAtom = useSetAtom(isLoggedInAtom)

  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  // ------------------------- USING FRAPPE AUTH -------------------------

  const { isValidating, isLoading, login, error, getUserCookie } = useFrappeAuth()

  setCustomError('')
  const loginHandler = () => {
    login({ username: data.username, password: data.password })
      .then((res) => {
        navigate('/dashboard')
      })
      .catch((err) => {
        setLoginError(err)
      })

    setisLoggedInAtom(true)
    setIsLogin(isLoggedIn)
    setLoggedInUser(data)

    reset()
  }
  return (
    <section
      className="parallx w-full h-screen bg-cover bg-center p-0 m-0"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-center items-center bg-black dark:bg-gray-950 p-8 rounded-lg shadow-lg xl:w-1/2 w-3/4 opacity-90">
          <div className="hidden md:flex flex-wrap items-center justify-center h-full w-1/2 text-center text-white">
            <p className="text-4xl my-8 mx-4 uppercase ">
              <span className="text-blue-800">AfyaLink</span> Developers Portal
            </p>
            <p className="text-lg m-4">
              Accelerate Connectivity of your health facility to the digital superhighway with
              Developer-First HIE APIs.
            </p>
          </div>
          <div className="lg:w-1/2 w-full lg:py-8 lg:px-8 py-4 px-2 m-4">
            <h1 className="text-3xl tracking-wider text-gray-800 uppercase dark:text-white">
              Login to your Account
            </h1>
            <div>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 gap-2 mt-8 text-left"
              >
                <div>
                  <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                    Username
                  </label>
                  <input
                    type="text"
                    placeholder="Username"
                    className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                    {...register('username', { required: true })}
                  />
                  {errors.username && <p className="text-red-500 text-sm">Username is required</p>}
                </div>
                <div>
                  <label className="block mb-2 text-md text-gray-600 dark:text-gray-200">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      className="block w-full px-5 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                      {...register('password', { required: true })}
                    />
                    <div className="absolute inset-y-0 right-0">
                      <PasswordToggleButton
                        showPassword={showPassword}
                        onToggle={togglePasswordVisibility}
                      />
                    </div>
                  </div>
                </div>
                {errors.password && <p className="text-red-500 text-sm">Password is required</p>}

                {customError && (
                  <div
                    className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative my-1"
                    role="alert"
                  >
                    <div className="flex items-center">
                      <CIcon icon={cilWarning} className="w-5 h-5 mr-2" />
                      <span className="block sm:inline">{customError}</span>
                    </div>
                  </div>
                )}
                {loginError && (
                  <CCallout className="bg-red-400 p-1 text-center text-sm border-0 ">
                    {loginError.message}
                  </CCallout>
                )}
                <button
                  className="flex items-center justify-between w-full px-6 py-3 mt-4 text-sm tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
                  disabled={isLoading}
                  onClick={loginHandler}
                >
                  <span>Login</span>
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
            </div>
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Don&quot;t have an account?
              <span className="text-blue-500 cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
                Create one
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginForm
