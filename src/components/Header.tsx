import { useState } from 'react'
import { ThemeToggle } from './ThemeToggle'

// Itens do menu: o "id" é o mesmo id da seção na página (âncora #id).
const NAV_ITEMS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
]

export function Header() {
  // Controla se o menu está aberto no celular.
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="header__logo">
          Lucas<span>.dev</span>
        </a>

        <nav
          id="menu"
          className={menuOpen ? 'nav nav--open' : 'nav'}
          aria-label="Menu principal"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <ThemeToggle />
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
