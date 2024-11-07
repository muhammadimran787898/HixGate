import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'

const Settings = () => {
  const [data, setControlData] = useState(null)

  if (data == null) {
    return <EmptyPage />
  } else {
    return <div>Settings </div>
  }
}

export default Settings
