import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'

const Docs = () => {
  const [data, setControlData] = useState(null)

  if (data == null) {
    return <EmptyPage />
  } else {
    return <div>Docs</div>
  }
}

export default Docs
