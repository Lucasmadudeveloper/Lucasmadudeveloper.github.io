import { useLanguage } from '../i18n/useLanguage'

// Primeira seção do site: apresentação rápida.
// Os textos definitivos entram na etapa 5 (conteúdo).
export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="hero__greeting">{t.hero.greeting}</p>
        <h1 className="hero__name">Lucas Madureira</h1>
        <p className="hero__role">{t.hero.role}</p>
        <div className="hero__actions">
          <a href="#projetos" className="button">
            {t.hero.viewProjects}
          </a>
          <a href="#contato" className="button button--outline">
            {t.hero.contact}
          </a>
        </div>
      </div>
    </section>
  )
}
