import { useLanguage } from '../i18n/useLanguage'
import { Section } from './Section'

export function About() {
  const { t } = useLanguage()

  return (
    <Section id="sobre" title={t.about.title}>
      <div className="about">
        <div className="about__text">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="about__highlights">
          {t.about.highlights.map((item) => (
            <li key={item.label} className="card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
