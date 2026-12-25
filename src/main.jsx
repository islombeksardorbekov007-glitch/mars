import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SocialProvider } from './context/SocialContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SocialProvider>
        <App />
      </SocialProvider>
    </BrowserRouter>
  </StrictMode>,
)
