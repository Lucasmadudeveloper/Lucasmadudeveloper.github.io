import type { ReactNode } from 'react'

// Props: os "parâmetros de entrada" do componente, tipados com TypeScript.
type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

// Componente reutilizável: toda seção do site tem o mesmo formato.
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2 className="section__title">{title}</h2>
        {children}
      </div>
    </section>
  )
}
