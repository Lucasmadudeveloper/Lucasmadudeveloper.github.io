import photo from '../assets/lucas-madureira.jpg'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

// Primeira seção do site: apresentação rápida com foto.
export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div>
          <p className="hero__greeting">{t.hero.greeting}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{t.hero.role}</p>
          <p className="hero__tagline">{t.hero.tagline}</p>
          <div className="hero__actions">
            <a href="#projetos" className="button">
              {t.hero.viewProjects}
            </a>
            <a href={profile.cvUrl} className="button button--outline" download>
              {t.hero.downloadCv}
            </a>
            <a href="#contato" className="button button--outline">
              {t.hero.contact}
            </a>
          </div>
        </div>

        {/* O Vite troca o import da imagem pelo caminho final do arquivo no build. */}
        <img className="hero__photo" src={photo} alt={t.hero.photoAlt} width="1086" height="1448" />
      </div>
    </section>
  )
}
