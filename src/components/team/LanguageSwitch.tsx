'use client'

import { LOCALES, useI18n } from '@/lib/i18n'
import { Check, Globe } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n()
  const prefersReducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [coords, setCoords] = useState({ top: 0, right: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const updateCoords = () => {
      const button = rootRef.current?.querySelector('button')
      if (!button) return
      const rect = button.getBoundingClientRect()
      setCoords({
        top: rect.bottom + 10,
        right: window.innerWidth - rect.right,
      })
    }

    updateCoords()

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return
      }
      setOpen(false)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('resize', updateCoords)
    window.addEventListener('scroll', updateCoords, true)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('resize', updateCoords)
      window.removeEventListener('scroll', updateCoords, true)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        type="button"
        className="navbar__icon-btn"
        aria-label={t.nav.languageAria}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={16} strokeWidth={1.8} aria-hidden />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={menuRef}
                id={menuId}
                className="lang-menu"
                role="listbox"
                aria-label={t.nav.language}
                style={{ top: coords.top, right: coords.right }}
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={panelTransition}
              >
                {LOCALES.map((item) => {
                  const isActive = locale === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`lang-menu__item${isActive ? ' lang-menu__item--active' : ''}`}
                      onClick={() => {
                        setLocale(item.id)
                        setOpen(false)
                      }}
                    >
                      <span className="lang-menu__code">{item.code}</span>
                      <span className="lang-menu__name">{item.nativeName}</span>
                      {isActive && (
                        <Check size={16} className="lang-menu__check" aria-hidden />
                      )}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}
