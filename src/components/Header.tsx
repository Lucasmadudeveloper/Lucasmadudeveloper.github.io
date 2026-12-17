import { useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const { t } = useLanguage()
  // Controla se o menu está aberto no celular.
  const [menuOpen, setMenuOpen] = useState(false)

  // Itens do menu: o "id" é o mesmo id da seção na página (âncora #id).
  const navItems = [
    { id: 'sobre', label: t.nav.about },
    { id: 'habilidades', label: t.nav.skills },
    { id: 'projetos', label: t.nav.projects },
    { id: 'experiencia', label: t.nav.experience },
    { id: 'contato', label: t.nav.contact },
  ]

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="header__logo">
          <Logo size={30} />
          <span className="header__logo-text">
            Lucas<span>.dev</span>
          </span>
        </a>

        <nav
          id="menu"
          className={menuOpen ? 'nav nav--open' : 'nav'}
          aria-label={t.a11y.mainMenu}
        >
          {navItems.map((item) => (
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
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
