import React from 'react'
import { AppContent, AppSidebar, AppFooter, AppHeader } from '../components/index'
import Protected from '../Protected'

const DefaultLayout = () => {
  return (
    <div>
      <Protected>
        <AppSidebar />
        <div className="wrapper d-flex flex-column min-vh-100">
          <AppHeader />
          <div className="body flex-grow-1">
            <AppContent />
          </div>
          <AppFooter />
        </div>
      </Protected>
    </div>
  )
}

export default DefaultLayout
