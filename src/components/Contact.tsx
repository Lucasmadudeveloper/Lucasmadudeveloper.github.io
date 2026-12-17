import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import { Section } from './Section'

export function Contact() {
  const { t } = useLanguage()
  const c = t.contact

  // Cada contato vira um cartão clicável.
  const items = [
    { label: c.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: c.whatsapp, value: profile.phoneDisplay, href: profile.whatsappUrl },
    { label: c.linkedin, value: 'lucas-madureira', href: profile.linkedinUrl },
    { label: c.github, value: 'Lucasmadudeveloper', href: profile.githubUrl },
  ]

  return (
    <Section id="contato" title={c.title}>
      <p className="contact__text">{c.text}</p>
      <ul className="contact">
        {items.map((item) => (
          <li key={item.label}>
            <a
              className="card contact__item"
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </a>
          </li>
        ))}
        <li>
          {/* "download" faz o navegador baixar o PDF em vez de só abrir. */}
          <a className="card contact__item" href={profile.cvUrl} download>
            <span>{c.cv}</span>
            <strong>{c.cvAction} ↓</strong>
          </a>
        </li>
      </ul>
    </Section>
  )
}
