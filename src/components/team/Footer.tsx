import { CONTACT_GITHUB } from '@/lib/team'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <p className="footer__text">© {year} - UDs89 — Technological Services</p>
        <nav className="footer__links" aria-label="Enlaces del equipo">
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
