import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { Footer } from './components/Footer'

// Componente principal: monta a página com todas as seções.
// O conteúdo de cada seção entra na etapa 5.
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section id="sobre" title="Sobre mim">
          <p className="placeholder">Em breve.</p>
        </Section>
        <Section id="habilidades" title="Habilidades">
          <p className="placeholder">Em breve.</p>
        </Section>
        <Section id="projetos" title="Projetos">
          <p className="placeholder">Em breve.</p>
        </Section>
        <Section id="experiencia" title="Experiência e formação">
          <p className="placeholder">Em breve.</p>
        </Section>
        <Section id="contato" title="Contato">
          <p className="placeholder">Em breve.</p>
        </Section>
      </main>
      <Footer />
    </>
  )
}

export default App
