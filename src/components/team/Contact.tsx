import { CONTACT_EMAIL, CONTACT_TEXT } from '@/lib/team'
import { ExternalLinkIcon } from './SocialIcons'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contacto" className="section contact">
      <div className="container contact__inner">
        <span className="section-tag">Contacto</span>
        <h2 className="contact__title">¿Hablamos?</h2>
        <p className="contact__text">{CONTACT_TEXT}</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="contact__email">
          <span>{CONTACT_EMAIL}</span>
          <ExternalLinkIcon />
        </a>
      </div>
    </Section>
  )
}
