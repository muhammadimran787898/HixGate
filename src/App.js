import React, { Suspense, useEffect, useRef } from 'react'
import { FrappeProvider } from 'frappe-react-sdk'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import TawkMessengerReact from '@tawk.to/tawk-messenger-react'
import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'
import UserProvider from './components/UserContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import LandingPage from './views/pages/landing/LandingPage'
import Apps from './components/Apps'
import DataFetcher from './utils/DataFetcher'
import { GlobalDataProvider } from './GlobalDataContext'
import 'swagger-ui-react/swagger-ui.css'
import AfyaLinkSupport from './components/AfyaLinkSupport/AfyaLinkSupport'
import AfyaLinkSupportExternal from './components/AfyaLinkSupport/AfyaLinkSupportExternal'
import AfyaLinkForum from './components/AfyaLinkSupport/AfyaLinkForum'
import LoginSection from './components/auth/LoginSection'
import { ENDPOINTS } from './api/apiConfig'

let DevTools
if (import.meta.env.VITE_MODE === 'development') {
  DevTools = React.lazy(() =>
    import('jotai-devtools').then((module) => ({ default: module.DevTools })),
  )
}

// import { DevTools } from 'jotai-devtools'
import { Provider as JotaiProvider } from 'jotai'
// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// Pages
const LoginPage = React.lazy(() => import('./views/pages/loginpage/LoginPage'))
const Signup = React.lazy(() => import('./views/pages/signup/Signup'))
const ForgotPassword = React.lazy(() => import('./views/pages/forgotPassword/ForgotPassword'))
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'))
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'))

const App = () => {
  // const { currentUser } = useFrappeAuth()

  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)
  const tawkMessengerRef = useRef()

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
    setColorMode('light')
  }, [])

  // useEffect(() => {
  //   if (import.meta.env.VITE_MODE === 'development') {
  //     const { mountStoreDevtools } = require('jotai-devtools')
  //     mountStoreDevtools()
  //   }
  // }, [])

  const userToken = () => {
    return `token ${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_KEY}:${import.meta.env.VITE_PROD_HIECASTLE_ADMIN_SECRET}`
  }

  const frappeConfig = {
    url: `${ENDPOINTS.HIECASTLE_DIRECT}`,
    tokenParams: {
      // useToken: true,
      token: userToken(),
      type: 'token',
      credentials: 'include',
    },
  }

  return (
    <JotaiProvider>
      <FrappeProvider {...frappeConfig}>
        <GlobalDataProvider>
          <DataFetcher>
            <BrowserRouter basename="/">
              <Suspense
                fallback={
                  <div className="pt-3 text-center">
                    <CSpinner color="primary" variant="grow" />
                  </div>
                }
              >
                <UserProvider>
                  {/* <TawkMessengerReact propertyId={tawkto_property_id} widgetId={tawkto_widget_id} /> */}
                  <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={true}
                    closeOnClick
                    rtl={false}
                    draggable
                    pauseOnHover
                    theme="colored"
                  />
                  <Routes>
                    <Route path="/404" name="Page 404" element={<Page404 />} />
                    <Route path="/apps" name="apps" element={<Apps />} />
                    <Route path="/" name="home" element={<LandingPage />} />
                    <Route path="/500" name="Page 500" element={<Page500 />} />
                    <Route path="/login" name="Login Page" element={<LoginPage />} />
                    <Route path="/afyalink-support" name="Login Page" element={<AfyaLinkForum />} />
                    <Route path="/register" name="Signup Page" element={<Signup />} />
                    <Route
                      path="/forgot-password"
                      name="Forgot Password Page"
                      element={<ForgotPassword />}
                    />
                    <Route path="*" name="Home" element={<DefaultLayout />} />
                  </Routes>
                  {import.meta.env.VITE_MODE === 'development' && DevTools && (
                    <Suspense fallback={null}>
                      <DevTools />
                    </Suspense>
                  )}
                </UserProvider>
              </Suspense>
            </BrowserRouter>
          </DataFetcher>
        </GlobalDataProvider>
      </FrappeProvider>
    </JotaiProvider>
  )
}

export default App
