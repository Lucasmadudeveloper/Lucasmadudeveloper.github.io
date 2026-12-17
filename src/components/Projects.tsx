import { profile, projectTech, repoUrl } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import { Section } from './Section'

// Lista de tecnologias em "etiquetas".
function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Projects() {
  const { t } = useLanguage()
  const p = t.projects

  return (
    <Section id="projetos" title={p.title}>
      {/* FitTrack: projeto em destaque, com vídeo */}
      <article className="project card">
        <span className="project__badge">{p.featured}</span>
        <h3>{p.fittrack.name}</h3>
        <p>{p.fittrack.summary}</p>

        <figure className="project__video">
          {/* preload="metadata": baixa só o início do vídeo até o visitante dar play. */}
          <video controls preload="metadata" playsInline>
            <source src={profile.fittrackVideoUrl} type="video/mp4" />
            {p.videoFallback}
          </video>
          <figcaption>{p.videoCaption}</figcaption>
        </figure>

        <div className="project__columns">
          <div>
            <h4>{p.storyLabel}</h4>
            {p.fittrack.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div>
            <ul className="checklist">
              {p.fittrack.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Convite para testar a versão publicada na OutSystems */}
        <div className="demo">
          <div>
            <h4>{p.fittrack.demo.title}</h4>
            <p>{p.fittrack.demo.text}</p>
            <p className="demo__note">{p.fittrack.demo.note}</p>
          </div>
          <a className="button" href={profile.fittrackDemoUrl} target="_blank" rel="noreferrer">
            {p.fittrack.demo.button} ↗
          </a>
        </div>

        <div className="project__footer">
          <TechList items={projectTech.fittrack} />
          <a href={repoUrl('fittrack-outsystems')} target="_blank" rel="noreferrer">
            {p.repoLink} →
          </a>
        </div>
      </article>

      {/* Este portfólio: o site em React + TypeScript */}
      <article className="project card">
        <h3>{p.portfolio.name}</h3>
        <p>{p.portfolio.summary}</p>
        <h4>{p.highlightsLabel}</h4>
        <ul className="checklist checklist--columns">
          {p.portfolio.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="project__footer">
          <TechList items={projectTech.portfolio} />
          <a href={repoUrl('Lucasmadudeveloper.github.io')} target="_blank" rel="noreferrer">
            {p.repoLink} →
          </a>
        </div>
      </article>

      {/* Outros repositórios */}
      <h3 className="subtitle">{p.othersTitle}</h3>
      <ul className="mini-projects">
        {p.others.map((project) => (
          <li key={project.repo}>
            <a className="card mini-project" href={repoUrl(project.repo)} target="_blank" rel="noreferrer">
              <strong>{project.name}</strong>
              <span>{project.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
