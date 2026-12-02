'use client'

import { useI18n } from '@/lib/i18n'
import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> }
}

function readTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  localStorage.setItem('theme', theme)
}

export default function ThemeToggle() {
  const { t } = useI18n()
  const prefersReducedMotion = useReducedMotion()
  const [theme, setTheme] = useState<Theme>('dark')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setTheme(readTheme())
    setReady(true)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const iconTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const }

  const commitTheme = (value: Theme) => {
    flushSync(() => {
      applyTheme(value)
      setTheme(value)
    })
  }

  const handleToggle = (_event: MouseEvent) => {
    const doc = document as ViewTransitionDocument
    const skipMotion =
      Boolean(prefersReducedMotion) || typeof doc.startViewTransition !== 'function'

    if (skipMotion) {
      const root = document.documentElement
      if (!prefersReducedMotion) root.classList.add('theme-transitioning')
      commitTheme(next)
      if (!prefersReducedMotion) {
        window.setTimeout(() => root.classList.remove('theme-transitioning'), 520)
      }
      return
    }

    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)'
    const duration = 560

    const transition = doc.startViewTransition!(() => {
      commitTheme(next)
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            opacity: [0, 1],
            filter: ['blur(16px)', 'blur(0px)'],
            transform: ['scale(1.05)', 'scale(1)'],
          },
          {
            duration,
            easing,
            pseudoElement: '::view-transition-new(root)',
          },
        )

        document.documentElement.animate(
          {
            opacity: [1, 0],
            filter: ['blur(0px)', 'blur(10px)'],
            transform: ['scale(1)', 'scale(0.97)'],
          },
          {
            duration,
            easing,
            pseudoElement: '::view-transition-old(root)',
          },
        )
      })
      .catch(() => {
        commitTheme(next)
      })
  }

  return (
    <button
      type="button"
      className="navbar__icon-btn"
      aria-label={next === 'light' ? t.theme.toLight : t.theme.toDark}
      onClick={handleToggle}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!ready || theme === 'dark' ? (
          <motion.span
            key="sun"
            className="navbar__icon"
            initial={ready ? { opacity: 0, rotate: -90, scale: 0.7 } : false}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={iconTransition}
          >
            <Sun size={16} strokeWidth={1.8} aria-hidden />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            className="navbar__icon"
            initial={ready ? { opacity: 0, rotate: 90, scale: 0.7 } : false}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
            transition={iconTransition}
          >
            <Moon size={16} strokeWidth={1.8} aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
