import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { eraseCookie, getCookie } from '@src/utils/CookieUtils'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const navigate = useNavigate()

  const checkAuth = () => {
    const sessionID = getCookie('sid')
    const userId = getCookie('user_id')
    const loggedInUserEmail = getCookie('loggedInUserEmail')

    if (
      (sessionID && sessionID === 'Guest') ||
      !userId ||
      userId === 'Guest' ||
      !loggedInUserEmail
    ) {
      handleLogout()
      return false
    }
    return true
  }

  const handleLogout = () => {
    // Clear all auth-related cookies
    eraseCookie('full_name')
    eraseCookie('loggedInUserEmail')
    eraseCookie('loggedInUsername')
    eraseCookie('sid')
    eraseCookie('user_id')

    setIsAuthenticated(false)
    navigate('/login')
  }

  // Check authentication status periodically
  useEffect(() => {
    const authCheck = setInterval(() => {
      checkAuth()
    }, 30000) // Check every 30 seconds

    // Cleanup on unmount
    return () => clearInterval(authCheck)
  }, [])

  // Add event listener for storage changes (handles multi-tab scenarios)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'sid' || e.key === 'user_id') {
        checkAuth()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, handleLogout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
