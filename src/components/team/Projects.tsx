'use client'

import { useI18n } from '@/lib/i18n'
import { PROJECTS } from '@/lib/team'
import { ExternalLinkIcon } from './SocialIcons'
import Section from './Section'

export default function Projects() {
  const { t } = useI18n()

  return (
    <Section id="proyectos">
      <div className="container">
        <span className="section-tag">{t.projects.tag}</span>
        <h2 className="section-title">{t.projects.title}</h2>
        <div className="section-divider" />

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const copy = project.soon
              ? { tag: t.projects.soonName, description: t.projects.soonDesc, name: t.projects.soonName }
              : {
                  tag: t.projects.items[project.name]?.tag ?? project.name,
                  description: t.projects.items[project.name]?.description ?? '',
                  name: project.name,
                }

            return (
              <article
                key={project.name}
                className={`project-card${project.soon ? ' project-card--soon' : ''}`}
              >
                <div className={`project-card__thumb${project.soon ? ' project-card__thumb--soon' : ''}`}>
                  <span className="project-card__emoji">{project.emoji}</span>
                </div>
                <div className="project-card__body">
                  <div className="project-card__tags">
                    <span className="project-card__tag">{copy.tag}</span>
                    {project.visibility && (
                      <span
                        className={`project-card__tag project-card__tag--${project.visibility}`}
                      >
                        {project.visibility === 'public' ? t.projects.public : t.projects.private}
                      </span>
                    )}
                  </div>
                  <h3 className="project-card__name">{copy.name}</h3>
                  <p className="project-card__desc">{copy.description}</p>
                  {project.href && (
                    <a
                      href={project.href}
                      className="project-card__link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.projects.view} ${copy.name}`}
                    >
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
