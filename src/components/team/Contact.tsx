import { CONTACT_EMAIL, CONTACT_GITHUB, CONTACT_TEXT } from '@/lib/team'
import { ExternalLinkIcon } from './SocialIcons'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contacto" className="section contact">
      <div className="container contact__inner">
        <span className="section-tag">Contacto</span>
        <h2 className="contact__title">¿Hablamos?</h2>
        <p className="contact__text">{CONTACT_TEXT}</p>
        <div className="contact__links">
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact__email">
            <span>{CONTACT_EMAIL}</span>
            <ExternalLinkIcon />
          </a>
          <a
            href={CONTACT_GITHUB}
            className="contact__email"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </Section>
  )
}
