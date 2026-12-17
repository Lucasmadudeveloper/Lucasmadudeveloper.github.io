import { useLanguage } from '../i18n/useLanguage'
import { Section } from './Section'

export function Experience() {
  const { t } = useLanguage()
  const e = t.experience

  return (
    <Section id="experiencia" title={e.title}>
      <h3 className="subtitle">{e.jobsTitle}</h3>
      {/* Linha do tempo: um item por emprego, do mais recente ao mais antigo. */}
      <ol className="timeline">
        {e.jobs.map((job) => (
          <li key={job.company + job.role} className="timeline__item">
            <h4>
              {job.role} <span>· {job.company}</span>
            </h4>
            <p className="timeline__period">{job.period}</p>
            <p>{job.description}</p>
          </li>
        ))}
      </ol>

      <div className="education">
        <div>
          <h3 className="subtitle">{e.educationTitle}</h3>
          <div className="card">
            <h4>{e.education.course}</h4>
            <p>{e.education.school}</p>
            <p className="timeline__period">{e.education.period}</p>
          </div>
        </div>
        <div>
          <h3 className="subtitle">{e.certificationsTitle}</h3>
          <ul className="certifications">
            {e.certifications.map((cert) => (
              <li key={cert.name}>
                <strong>{cert.name}</strong>
                <span>
                  {cert.issuer} · {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
