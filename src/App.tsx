import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { Footer } from './components/Footer'
import { useLanguage } from './i18n/useLanguage'

// Componente principal: monta a página com todas as seções.
// O conteúdo de cada seção entra na etapa 5.
function App() {
  const { t } = useLanguage()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section id="sobre" title={t.sections.about}>
          <p className="placeholder">{t.sections.comingSoon}</p>
        </Section>
        <Section id="habilidades" title={t.sections.skills}>
          <p className="placeholder">{t.sections.comingSoon}</p>
        </Section>
        <Section id="projetos" title={t.sections.projects}>
          <p className="placeholder">{t.sections.comingSoon}</p>
        </Section>
        <Section id="experiencia" title={t.sections.experience}>
          <p className="placeholder">{t.sections.comingSoon}</p>
        </Section>
        <Section id="contato" title={t.sections.contact}>
          <p className="placeholder">{t.sections.comingSoon}</p>
        </Section>
      </main>
      <Footer />
    </>
  )
}

export default App
