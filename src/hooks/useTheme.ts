import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

// Usa o tema salvo pelo visitante; se não houver, segue o tema do sistema.
function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') {
    return saved
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

// Hook: guarda o tema atual e devolve uma função para alternar.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  // Sempre que o tema muda, atualiza o atributo data-theme do <html>.
  // O CSS (index.css) troca as cores a partir desse atributo.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    // Só salva quando o visitante escolhe, para respeitar o sistema até lá.
    localStorage.setItem(STORAGE_KEY, next)
  }

  return { theme, toggleTheme }
}
