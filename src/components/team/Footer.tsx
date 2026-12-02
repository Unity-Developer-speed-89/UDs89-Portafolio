'use client'

import { useI18n } from '@/lib/i18n'
import { CONTACT_GITHUB } from '@/lib/team'
import Logo from './Logo'

export default function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo ariaLabel={t.logo.aria} />
        <p className="footer__text">© {year} - UDs89 — Technological Services</p>
        <nav className="footer__links" aria-label={t.footer.linksAria}>
          <a
            href={CONTACT_GITHUB}
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}
