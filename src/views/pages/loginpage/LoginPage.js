import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { useFrappeAuth } from 'frappe-react-sdk'
import { loggedInUseremail, loggedInUsername } from '@src/components/atoms/Atoms'
import { getCookie } from '@src/components/Cookies'
import {
  CCard,
  CCallout,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CSpinner,
  CButton,
} from '@coreui/react'
import UndrawLogin from '../../../assets/undraw/undraw_login_re_4vu2.svg'
import { useSetAtom } from 'jotai'
import { setCookie } from '@src/components/Cookies'
import { extractLoginError, extractResponseError, extractUserError } from '@src/utils/ExractErrors'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import { currentUserEmailAtom } from '@src/components/atoms/Atoms'
import PasswordToggleButton from '@src/components/PasswordToggleButton'

const LoginPage = () => {
  const [loginError, setLoginError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [customError, setCustomError] = useState('')
  const navigate = useNavigate()
  const setCurrentUserEmail = useSetAtom(currentUserEmailAtom)

  // ------------------------- USING FRAPPE AUTH -------------------------
  const { isValidating, login } = useFrappeAuth()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }
  }, [navigate])

  const loginHandler = (data) => {
    setIsLoading(true)
    login({ username: data.username, password: data.password })
      .then((res) => {
        setCookie('loggedInUsername', data.username.split('@')[0], 15 / 60)
        setCookie('loggedInUserEmail', data.username, 15 / 60)
        navigate('/control-tower')
        setCurrentUserEmail(data.username)
      })
      .catch((err) => {
        const extractederror = extractLoginError(err)
        setCustomError(extractederror)
        setLoginError(err)
      })
      .finally(() => {
        setIsLoading(false)
        reset()
      })
  }

  const handleForgotPassword = () => {
    navigate('/forgot-password')
  }

  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }
  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center bg-gray-100 p-0 shadow-lg w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex bg-black flex-wrap  h-full w-2/3  text-center text-white"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              opacity: 0.95,
            }}
          >
            <div className="m-auto  content-center w-1/2 cursor-pointer">
              <Link to="/">
                {' '}
                <p className="text-6xl my-4  uppercase font-bold leading-snug ">
                  <span className="text-blue-400">AFYALINK </span> API GATEWAY
                </p>
                <p className="text-xl m-4">
                  Accelerate Connectivity of your health facility to the digital superhighway with
                  Developer-First HIE APIs
                </p>
              </Link>
            </div>
          </div>

          {/* -------------LOGIN PROCESS ----------------- */}

          <div className="bg-gray-100 h-full align-middle items-center flex overflow-auto">
            <div className="bg-gray-100 w-full max-w-xl p-2 ">
              <div className="m-3">
                <div className="text-center mb-4 ">
                  <div className="mb-4">
                    <img
                      src={UndrawLogin}
                      alt="Login illustration"
                      className="w-2/3 h-auto m-auto"
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Login to AfyaLink</h2>
                </div>
                <div>
                  <p className="text-gray-700">Enter your email and password to login</p>
                  <form
                    onSubmit={handleSubmit(loginHandler)}
                    className="grid grid-cols-1 gap-2 mt-8 text-left"
                  >
                    <div>
                      <label className="block mb-2 text-md text-gray-600 ">Email Address</label>
                      <input
                        type="text"
                        placeholder=""
                        className="block w-full pl-3 py-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                        {...register('username', { required: true })}
                      />
                      {errors.username && <p className="text-red-500 text-sm">Email is required</p>}
                    </div>
                    <div>
                      <label className="block mb-2 text-md text-gray-600">Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder=""
                          className="block w-full pl-3 p-3 mt-2 text-black placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                          {...register('password', { required: true })}
                        />
                        <div className="absolute inset-y-0 right-0 mt-2">
                          <PasswordToggleButton
                            showPassword={showPassword}
                            onToggle={togglePasswordVisibility}
                          />
                        </div>
                      </div>

                      {errors.password && (
                        <p className="text-red-500 text-sm">Password is required</p>
                      )}
                    </div>
                    <div>
                      {customError ? (
                        <div
                          className="w-full bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-r relative my-1"
                          role="alert"
                        >
                          <div className="flex items-center">
                            <CIcon icon={cilWarning} className="w-5 h-5 mr-2 flex-shrink-0" />
                            <span className="block sm:inline">{customError}</span>
                          </div>
                        </div>
                      ) : loginError && loginError.message ? (
                        <CCallout className="bg-red-400 p-1 text-center text-sm border-0 text-white">
                          {loginError.message}
                        </CCallout>
                      ) : null}

                      <button className="flex items-center justify-center w-full px-6 py-3 mt-2 text-lg tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50">
                        {isLoading ? (
                          <>
                            <CSpinner
                              size="sm"
                              variant="grow"
                              style={{ width: '1.5rem', height: '1.5rem', margin: 'auto' }}
                            />
                          </>
                        ) : (
                          <>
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
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              <CCardFooter className="text-center mt-1 text-lg">
                <p className="text-gray-600">
                  Don&apos;t have an account?
                  <span className="text-blue-600 cursor-pointer">
                    <Link to="/register" className="mx-2 text-base">
                      Sign up
                    </Link>
                  </span>
                </p>

                {/* "Forgot Password?" section */}
                <p className=" mt-2 mb-4 text-center text-sm text-gray-700">
                  <Link to="/forgot-password" className="text-blue-600">
                    Forgot Password?
                  </Link>
                </p>
              </CCardFooter>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
