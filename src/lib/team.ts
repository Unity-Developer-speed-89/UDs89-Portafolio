import type { NavItemId, StackCategoryId, StatKey, TeamMemberId } from '@/lib/i18n/types'

export const CONTACT_EMAIL = 'contact@uds89.com'

export const CONTACT_GITHUB = 'https://github.com/Unity-Developer-speed-89'

export const NAV_LINKS = [
  { href: '#nosotros', section: 'nosotros' },
  { href: '#stack', section: 'stack' },
  { href: '#proyectos', section: 'proyectos' },
  { href: '#equipo', section: 'equipo' },
  { href: '#contacto', section: 'contacto' },
] as const satisfies ReadonlyArray<{ href: string; section: NavItemId }>

export const STATS = [
  { number: '3', key: 'members' },
  { number: '7+', key: 'projects' },
  { number: '10+', key: 'techs' },
  { number: '100%', key: 'dedication' },
] as const satisfies ReadonlyArray<{ number: string; key: StatKey }>

export type TechColor = 'teal' | 'purple' | 'amber'

export type StackCategory = {
  id: StackCategoryId
  technologies: { name: string; color: TechColor }[]
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'backend',
    technologies: [
      { name: 'NestJS', color: 'teal' },
      { name: 'Node.js', color: 'teal' },
      { name: 'Go', color: 'teal' },
      { name: 'Python', color: 'teal' },
      { name: 'Java', color: 'teal' },
    ],
  },
  {
    id: 'frontend',
    technologies: [{ name: 'Next.js', color: 'teal' }],
  },
  {
    id: 'databases',
    technologies: [
      { name: 'PostgreSQL', color: 'purple' },
      { name: 'SQLite', color: 'purple' },
    ],
  },
  {
    id: 'infra',
    technologies: [
      { name: 'Ubuntu Server', color: 'amber' },
      { name: 'Debian', color: 'amber' },
    ],
  },
]

export type ProjectVisibility = 'public' | 'private'

export type Project = {
  emoji: string
  name: string
  href?: string
  visibility?: ProjectVisibility
  soon?: boolean
}

export const PROJECTS: Project[] = [
  {
    emoji: '🎓',
    name: 'GRAU',
    href: 'https://grau.uptzulia.edu.ve/',
    visibility: 'private',
  },
  {
    emoji: '🌐',
    name: 'Web UPTZ',
    href: 'https://www.uptzulia.edu.ve/',
    visibility: 'private',
  },
  {
    emoji: '🚚',
    name: 'SIGUM',
    href: 'https://github.com/ejeoxlac/SIGUM',
    visibility: 'private',
  },
  {
    emoji: '🏘️',
    name: 'SCCSC',
    href: 'https://github.com/ejeoxlac/SCCSC',
    visibility: 'private',
  },
  {
    emoji: '🔥',
    name: 'SPGAS',
    href: 'https://github.com/Unity-Developer-speed-89/SPGAS',
    visibility: 'private',
  },
  {
    emoji: '📜',
    name: 'PIRC',
    href: 'https://github.com/OsmarRosales/PIRC',
    visibility: 'private',
  },
  {
    emoji: '🆘',
    name: 'SOS Infancia VE',
    href: 'https://github.com/Unity-Developer-speed-89/SOSInfanciaVE',
    visibility: 'public',
  },
  {
    emoji: '✦',
    name: 'soon',
    soon: true,
  },
]

export type SocialLink = {
  type: 'web' | 'github' | 'linkedin' | 'x' | 'instagram' | 'beacons'
  href: string
  label: string
}

export type TeamMember = {
  initials: TeamMemberId
  name: string
  badgeVariant: 'teal' | 'gray'
  socials: SocialLink[]
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'BN',
    name: 'Bill Anthony Niño Riera',
    badgeVariant: 'teal',
    socials: [
      { type: 'web', href: 'https://ejeoxlac.com', label: 'Web de Ejeoxlac' },
      { type: 'github', href: 'https://github.com/ejeoxlac', label: 'GitHub de Ejeoxlac' },
      { type: 'linkedin', href: 'https://www.linkedin.com/in/ejeoxlac/', label: 'LinkedIn de Ejeoxlac' },
      { type: 'instagram', href: 'https://www.instagram.com/ejeoxlac/', label: 'Instagram de Ejeoxlac' },
      { type: 'x', href: 'https://x.com/ejeoxlac', label: 'X de Ejeoxlac' },
      { type: 'beacons', href: 'https://beacons.ai/ejeoxlac', label: 'Beacons de Ejeoxlac' },
    ],
  },
  {
    initials: 'DC',
    name: 'Danis Chirinos',
    badgeVariant: 'teal',
    socials: [
      { type: 'github', href: '#', label: 'GitHub de Danis Chirinos' },
      { type: 'instagram', href: '#', label: 'Instagram de Danis Chirinos' },
      { type: 'linkedin', href: '#', label: 'LinkedIn de Danis Chirinos' },
      { type: 'beacons', href: '#', label: 'Beacons de Danis Chirinos' },
    ],
  },
  {
    initials: 'OR',
    name: 'Osmar Rosales',
    badgeVariant: 'gray',
    socials: [
      { type: 'github', href: '#', label: 'GitHub de Osmar Rosales' },
      { type: 'instagram', href: '#', label: 'Instagram de Osmar Rosales' },
      { type: 'linkedin', href: '#', label: 'LinkedIn de Osmar Rosales' },
      { type: 'beacons', href: '#', label: 'Beacons de Osmar Rosales' },
    ],
  },
]
