// O ano é calculado quando a página carrega, então nunca fica desatualizado.
// Fica fora do componente porque o React pede que a renderização não dependa
// de valores que mudam sozinhos, como a data atual.
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} Lucas Madureira. Feito com React + TypeScript.</p>
      </div>
    </footer>
  )
}
