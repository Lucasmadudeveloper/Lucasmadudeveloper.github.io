// Primeira seção do site: apresentação rápida.
// Os textos definitivos entram na etapa 5 (conteúdo).
export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="hero__greeting">Olá, eu sou</p>
        <h1 className="hero__name">Lucas Madureira</h1>
        <p className="hero__role">Desenvolvedor OutSystems &amp; Full Stack</p>
        <div className="hero__actions">
          <a href="#projetos" className="button">
            Ver projetos
          </a>
          <a href="#contato" className="button button--outline">
            Contato
          </a>
        </div>
      </div>
    </section>
  )
}
