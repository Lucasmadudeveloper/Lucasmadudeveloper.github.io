import { useContext } from 'react'
import { LanguageContext } from './context'

// Hook para os componentes lerem o idioma e os textos:
//   const { t } = useLanguage()
//   <h1>{t.hero.greeting}</h1>
export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error('useLanguage precisa estar dentro do <LanguageProvider>')
  }
  return value
}
