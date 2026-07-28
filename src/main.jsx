import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext'
import { RegionProvider } from './context/RegionContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <RegionProvider>
          <App />
        </RegionProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
