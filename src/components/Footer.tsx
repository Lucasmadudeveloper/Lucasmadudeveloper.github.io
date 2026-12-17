import { useLanguage } from '../i18n/useLanguage'

// O ano é calculado quando a página carrega, então nunca fica desatualizado.
// Fica fora do componente porque o React pede que a renderização não dependa
// de valores que mudam sozinhos, como a data atual.
const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {year} Lucas Madureira. {t.footer.madeWith}
        </p>
      </div>
    </footer>
  )
}
