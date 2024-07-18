import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'

const ControlTower = () => {
  const [data, setControlData] = useState(null)

  if (data == null) {
    return <EmptyPage />
  } else {
    return <>Control Tower </>
  }
}

export default ControlTower
