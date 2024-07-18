import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'

const Hangar = () => {
  const [data, setControlData] = useState(null)

  if (data == null) {
    return <EmptyPage />
  } else {
    return <div>Hangar</div>
  }
}

export default Hangar
