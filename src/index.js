import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'core-js'
import { FrappeProvider } from 'frappe-react-sdk'
import App from './App'
import store from './store'

const frappeConfig = {
  url: 'http://localhost:8000/app',
  apiKey: '975d97d3e46688f',
  apiSecret: '2266c6d39237093',
}

createRoot(document.getElementById('root')).render(
  <FrappeProvider config={frappeConfig}>
    <Provider store={store}>
      <App />
    </Provider>
  </FrappeProvider>,
)
