import React, { useEffect } from 'react'
import { getCookie } from '@src/components/Cookies'
import RegisterStep from './(component)/registerStep'
import { useNavigate, Link } from 'react-router-dom'

const SignupForm = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const loggedInUser = getCookie('loggedInUsername')
    if (loggedInUser) {
      navigate('/control-tower')
    }
  }, [navigate])

  return (
    <section className="parallax w-full h-screen bg-cover bg-center p-0 m-0">
      <div className="flex justify-center items-center h-full text-center">
        <div className="flex m-auto justify-evenly items-center  p-0 shadow-lg w-full h-full opacity-90">
          {/* ------------------- WELCOME TO CASTLE -------------------*/}
          <div
            className="hidden md:flex flex-wrap h-full max-w-7/12 text-center mx-auto "
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1494621930069-4fd4b2e24a11?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=715&q=80')`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              opacity: 0.95,
              width: '70%',
            }}
          >
            <div className="m-auto w-1/2 cursor-pointer ">
              <Link to="/">
                <p className="text-6xl my-4 mx-4 text-white uppercase font-bold leading-snug ">
                  <span className="text-blue-400">AfyaLink</span> PORTAL
                </p>
                <p className="text-lg m-4 text-white">
                  Accelerate Connectivity of your health facility to the digital superhighway with
                  Developer-First HIE APIs
                </p>
              </Link>
            </div>
          </div>
          {/* ------------------- CASTLE REGISTRATION PROCESS -------------------*/}
          <div
            id="registrationProcess"
            className="p-0 xl:w-1/2 lg:w:1/2 w-5/6 max-h-screen overflow-auto"
          >
            <RegisterStep />
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignupForm
