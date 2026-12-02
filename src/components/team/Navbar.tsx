'use client'

import { useI18n } from '@/lib/i18n'
import { NAV_LINKS } from '@/lib/team'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import LanguageSwitch from './LanguageSwitch'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const SECTION_IDS = ['hero', 'nosotros', 'stack', 'proyectos', 'equipo', 'contacto'] as const
const DESKTOP_NAV_QUERY = '(min-width: 1024px)'

const linkContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
}

const linkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function Navbar() {
  const { t } = useI18n()
  const prefersReducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const closeMobileMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  const scrollToSection = useCallback(
    (href: string) => {
      const targetId = href.slice(1)
      const target = document.getElementById(targetId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
      closeMobileMenu()
    },
    [closeMobileMenu],
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id
            if (sectionId === 'hero') {
              setActiveSection(null)
            } else {
              setActiveSection(sectionId)
            }
          }
        })
      },
      { threshold: 0.3, rootMargin: '-64px 0px -50% 0px' },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_NAV_QUERY)

    const closeOnDesktop = () => {
      if (mediaQuery.matches) closeMobileMenu()
    }

    closeOnDesktop()
    mediaQuery.addEventListener('change', closeOnDesktop)
    return () => mediaQuery.removeEventListener('change', closeOnDesktop)
  }, [closeMobileMenu])

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }

  const iconTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const }

  return (
    <header className="navbar" id="navbar">
      <div className="container navbar__inner">
        <Logo ariaLabel={t.logo.aria} animated />

        <div className="navbar__end">
          <nav className="navbar__nav" id="nav-menu" aria-label={t.nav.aria}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.section}
                href={link.href}
                className={`nav-link${activeSection === link.section ? ' active' : ''}`}
                data-section={link.section}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
              >
                {t.nav.items[link.section]}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <LanguageSwitch />
            <ThemeToggle />
            <button
              type="button"
              className="navbar__icon-btn navbar__menu-btn"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="nav-mobile-panel"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    className="navbar__icon"
                    initial={false}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                    transition={iconTransition}
                  >
                    <X size={16} strokeWidth={1.8} aria-hidden />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    className="navbar__icon"
                    initial={false}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                    transition={iconTransition}
                  >
                    <Menu size={16} strokeWidth={1.8} aria-hidden />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              key="nav-mobile-backdrop"
              className="navbar__backdrop"
              aria-label={t.nav.closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={panelTransition}
              onClick={closeMobileMenu}
            />
            <motion.div
              key="nav-mobile-panel"
              id="nav-mobile-panel"
              className="navbar__mobile"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={panelTransition}
            >
              <motion.nav
                className="navbar__mobile-links"
                aria-label={t.nav.aria}
                variants={linkContainerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {NAV_LINKS.map((link) => (
                  <motion.a
                    key={link.section}
                    href={link.href}
                    className={`navbar__mobile-link${
                      activeSection === link.section ? ' navbar__mobile-link--active' : ''
                    }`}
                    variants={linkVariants}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                  >
                    {t.nav.items[link.section]}
                  </motion.a>
                ))}
              </motion.nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
