'use client'

import { useI18n } from '@/lib/i18n'
import { TEAM_MEMBERS } from '@/lib/team'
import { SocialIcons } from './SocialIcons'
import Section from './Section'

export default function Team() {
  const { t } = useI18n()

  return (
    <Section id="equipo">
      <div className="container">
        <span className="section-tag">{t.team.tag}</span>
        <h2 className="section-title">{t.team.title}</h2>
        <div className="section-divider" />

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => {
            const copy = t.team.members[member.initials]

            return (
              <article key={member.name} className="team-card">
                <div className="team-card__avatar">{member.initials}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{copy.role}</span>
                <span className={`team-card__badge team-card__badge--${member.badgeVariant}`}>
                  {copy.badge}
                </span>
                <SocialIcons socials={member.socials} />
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
