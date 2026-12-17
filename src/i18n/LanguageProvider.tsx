import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './context'
import { pt } from './pt'
import { en } from './en'

const STORAGE_KEY = 'language'
const translations = { pt, en }

// Usa o idioma salvo pelo visitante; se não houver, segue o idioma do navegador.
function getInitialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') {
    return saved
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

// Envolve o site inteiro (ver main.tsx) e fornece o idioma atual e os textos.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const t = translations[language]

  // Atualiza o idioma do <html> (ajuda leitores de tela e o Google)
  // e o título da aba do navegador.
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = t.meta.title
  }, [language, t])

  function toggleLanguage() {
    const next: Language = language === 'pt' ? 'en' : 'pt'
    setLanguage(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
