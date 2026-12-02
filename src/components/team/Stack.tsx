'use client'

import { useI18n } from '@/lib/i18n'
import { STACK_CATEGORIES } from '@/lib/team'
import Section from './Section'

export default function Stack() {
  const { t } = useI18n()

  return (
    <Section id="stack">
      <div className="container">
        <span className="section-tag">{t.stack.tag}</span>
        <h2 className="section-title">{t.stack.title}</h2>
        <div className="section-divider" />

        <div className="stack-categories">
          {STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="stack-category">
              <h3 className="stack-category__label">{t.stack.categories[category.id]}</h3>
              <div className="tech-pills">
                {category.technologies.map((tech) => (
                  <span key={tech.name} className="tech-pill" data-color={tech.color}>
                    <span className="tech-pill__dot" />
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
