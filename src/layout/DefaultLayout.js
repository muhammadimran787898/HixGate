import React from 'react'
import AppContent from './component/AppContent'
import AppSidebar from './component/AppSidebar'
import AppFooter from './component/AppFooter'
import AppHeader from './component/AppHeader'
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
