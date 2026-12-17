import { useLanguage } from '../i18n/useLanguage'

// Botão "PT | EN": o idioma ativo aparece destacado.
export function LanguageToggle() {
  const { language, t, toggleLanguage } = useLanguage()

  return (
    <button
      type="button"
      className="icon-button lang-button"
      onClick={toggleLanguage}
      aria-label={t.a11y.switchLanguage}
      title={t.a11y.switchLanguage}
    >
      <span className={language === 'pt' ? 'lang-button__active' : ''}>PT</span>
      <span aria-hidden="true">|</span>
      <span className={language === 'en' ? 'lang-button__active' : ''}>EN</span>
    </button>
  )
}
