import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <p className="footer__text">© {year} - UDs89 — Technological Services</p>
      </div>
    </footer>
  )
}
