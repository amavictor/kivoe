import React from 'react'
import ReactDOM from 'react-dom/client'
import AssistantApp from './AssistantApp'
import '../index.css'
import { Provider } from 'react-redux'
import { store, persistor } from '../redux/store.js'
import { PersistGate } from 'redux-persist/integration/react'

const container = document.getElementById('assistant-root') ?? (() => {
  const fallback = document.createElement('div')
  fallback.id = 'assistant-root'
  document.body.appendChild(fallback)
  return fallback
})()

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AssistantApp />
      </PersistGate>
    </Provider>
  </React.StrictMode>,
)
