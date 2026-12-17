import { useLanguage } from '../i18n/useLanguage'
import { Section } from './Section'

export function Skills() {
  const { t } = useLanguage()

  return (
    <Section id="habilidades" title={t.skills.title}>
      <div className="skills">
        {t.skills.groups.map((group) => (
          <div key={group.title} className="card">
            <h3>{group.title}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="learning">
        <strong>{t.skills.learningTitle}:</strong> {t.skills.learning}
      </p>
    </Section>
  )
}
