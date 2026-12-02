export const LOCALES = [
  { id: 'es', code: 'ES', htmlLang: 'es', nativeName: 'Español' },
  { id: 'en', code: 'EN', htmlLang: 'en', nativeName: 'English' },
  { id: 'pt-BR', code: 'PT', htmlLang: 'pt-BR', nativeName: 'Português (Brasil)' },
] as const

export type Locale = (typeof LOCALES)[number]['id']

export const DEFAULT_LOCALE: Locale = 'es'

export function isLocale(value: unknown): value is Locale {
  return value === 'es' || value === 'en' || value === 'pt-BR'
}

export type NavItemId = 'nosotros' | 'stack' | 'proyectos' | 'equipo' | 'contacto'

export type StatKey = 'members' | 'projects' | 'techs' | 'dedication'

export type StackCategoryId = 'backend' | 'frontend' | 'databases' | 'infra'

export type TeamMemberId = 'BN' | 'DC' | 'OR'

export type Dictionary = {
  nav: {
    aria: string
    openMenu: string
    closeMenu: string
    language: string
    languageAria: string
    items: Record<NavItemId, string>
  }
  theme: {
    toLight: string
    toDark: string
  }
  logo: {
    aria: string
  }
  hero: {
    eyebrow: string
    titleBefore: string
    titleAccent: string
    titleAfter: string
    desc: string
    ctaProjects: string
    ctaTeam: string
  }
  about: {
    tag: string
    title: string
    text: string
    stats: Record<StatKey, string>
  }
  stack: {
    tag: string
    title: string
    categories: Record<StackCategoryId, string>
  }
  projects: {
    tag: string
    title: string
    public: string
    private: string
    view: string
    soonName: string
    soonDesc: string
    items: Record<string, { tag: string; description: string }>
  }
  team: {
    tag: string
    title: string
    members: Record<TeamMemberId, { role: string; badge: string }>
  }
  contact: {
    tag: string
    title: string
    text: string
  }
  footer: {
    linksAria: string
  }
}
