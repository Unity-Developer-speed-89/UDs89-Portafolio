'use client'

import { useI18n } from '@/lib/i18n'
import { CONTACT_EMAIL } from '@/lib/team'
import { ExternalLinkIcon } from './SocialIcons'
import Section from './Section'

export default function Contact() {
  const { t } = useI18n()

  return (
    <Section id="contacto" className="section contact">
      <div className="container contact__inner">
        <span className="section-tag">{t.contact.tag}</span>
        <h2 className="contact__title">{t.contact.title}</h2>
        <p className="contact__text">{t.contact.text}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="contact__email">
          <span>{CONTACT_EMAIL}</span>
          <ExternalLinkIcon />
        </a>
      </div>
    </Section>
  )
}
