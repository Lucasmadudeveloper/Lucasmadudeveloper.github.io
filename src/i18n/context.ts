import { createContext } from 'react'
import type { Translations } from './pt'

export type Language = 'pt' | 'en'

// O que o contexto entrega para qualquer componente do site.
export type LanguageContextValue = {
  language: Language
  t: Translations // "t" de "textos": t.hero.greeting, t.nav.about...
  toggleLanguage: () => void
}

// O Context funciona como uma "variável global" do React: o Provider
// guarda o valor, e qualquer componente dentro dele consegue ler.
export const LanguageContext = createContext<LanguageContextValue | null>(null)
