import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// WHY react-redux? 
// 'react-redux' is the official library that connects our React components to the Redux store.
// Without this Provider, React has no idea that Redux even exists.
import { Provider } from 'react-redux'

// WHY import store? 
// We need to give the Provider our central database that we created in store.js.
// By wrapping <App /> in the Provider, every component inside the app can now read/write to the store.
import { store } from './redux/store'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
