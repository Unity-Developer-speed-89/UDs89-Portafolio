'use client'

import { useI18n } from '@/lib/i18n'
import { STATS } from '@/lib/team'
import Section from './Section'

export default function About() {
  const { t } = useI18n()

  return (
    <Section id="nosotros">
      <div className="container">
        <span className="section-tag">{t.about.tag}</span>
        <h2 className="section-title">{t.about.title}</h2>
        <div className="section-divider" />

        <div className="nosotros-grid">
          <p className="nosotros-text">{t.about.text}</p>

          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.key} className="stat-card">
                <span className="stat-card__number">{stat.number}</span>
                <span className="stat-card__label">{t.about.stats[stat.key]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
