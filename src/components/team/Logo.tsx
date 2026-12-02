import Image from 'next/image'

const LOGO_MARK_SRC = '/uds89-symbol.svg'
const LOGO_MARK_WIDTH = 212
const LOGO_MARK_HEIGHT = 162

type LogoProps = {
  href?: string
  ariaLabel?: string
}

export default function Logo({ href = '#hero', ariaLabel = 'UDs89 — Inicio' }: LogoProps) {
  return (
    <a href={href} className="logo" aria-label={ariaLabel}>
      <Image
        src={LOGO_MARK_SRC}
        alt=""
        width={LOGO_MARK_WIDTH}
        height={LOGO_MARK_HEIGHT}
        className="logo__mark"
        priority
        aria-hidden
      />
      <span className="logo__wordmark">
        UDs<span className="logo__accent">89</span>
      </span>
    </a>
  )
}
