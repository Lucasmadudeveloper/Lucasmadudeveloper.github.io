import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* O Provider envolve o App para todos os componentes acessarem o idioma. */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
