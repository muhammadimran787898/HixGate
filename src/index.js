import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'core-js'
import App from './App'
import store from './store'
import './index.css'
import { SWRConfig } from 'swr'

createRoot(document.getElementById('root')).render(
  <SWRConfig
    // eslint-disable-next-line no-undef
    value={{ revalidateOnFocus: false, keepPreviousData: true, provider: () => new Map() }}
  >
    <Provider store={store}>
      <App />
    </Provider>
  </SWRConfig>,
)
