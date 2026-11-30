export const CONTACT_EMAIL = 'contact@uds89.com'

export const CONTACT_GITHUB = 'https://github.com/Unity-Developer-speed-89'

export const CONTACT_TEXT =
  'Estamos abiertos a proyectos, colaboraciones y consultas. Cuéntanos tu idea y el equipo UDs89 te responderá lo antes posible.'

export const NAV_LINKS = [
  { href: '#nosotros', label: 'Nosotros', section: 'nosotros' },
  { href: '#stack', label: 'Stack', section: 'stack' },
  { href: '#proyectos', label: 'Proyectos', section: 'proyectos' },
  { href: '#equipo', label: 'Equipo', section: 'equipo' },
  { href: '#contacto', label: 'Contacto', section: 'contacto' },
] as const

export const STATS = [
  { number: '3', label: 'Integrantes' },
  { number: '7+', label: 'Proyectos' },
  { number: '10+', label: 'Tecnologías' },
  { number: '100%', label: 'Dedicación' },
] as const

export type TechColor = 'teal' | 'purple' | 'amber'

export type StackCategory = {
  label: string
  technologies: { name: string; color: TechColor }[]
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    label: 'Backend & Frameworks',
    technologies: [
      { name: 'NestJS', color: 'teal' },
      { name: 'Node.js', color: 'teal' },
      { name: 'Go', color: 'teal' },
      { name: 'Python', color: 'teal' },
      { name: 'Java', color: 'teal' },
    ],
  },
  {
    label: 'Frontend',
    technologies: [{ name: 'Next.js', color: 'teal' }],
  },
  {
    label: 'Bases de datos',
    technologies: [
      { name: 'PostgreSQL', color: 'purple' },
      { name: 'SQLite', color: 'purple' },
    ],
  },
  {
    label: 'Infraestructura',
    technologies: [
      { name: 'Ubuntu Server', color: 'amber' },
      { name: 'Debian', color: 'amber' },
    ],
  },
]

export type ProjectVisibility = 'public' | 'private'

export type Project = {
  emoji: string
  tag: string
  name: string
  description: string
  href?: string
  visibility?: ProjectVisibility
  soon?: boolean
}

export const PROJECTS: Project[] = [
  {
    emoji: '🎓',
    tag: 'Sistema académico',
    name: 'GRAU',
    description:
      'Gestión académica universitaria: pensum, matrícula, notas, evaluación docente y reportes. Next.js, NestJS y PostgreSQL.',
    href: 'https://grau.uptzulia.edu.ve/',
    visibility: 'private',
  },
  {
    emoji: '🌐',
    tag: 'Sitio web',
    name: 'Web UPTZ',
    description:
      'Sitio institucional de la Universidad Politécnica Territorial del Zulia: oferta académica, servicios estudiantiles y noticias.',
    href: 'https://www.uptzulia.edu.ve/',
    visibility: 'private',
  },
  {
    emoji: '🚚',
    tag: 'Web App',
    name: 'SIGUM',
    description:
      'Registro de camiones de agua por parroquia, con dashboard, ficha por vehículo y códigos QR. Next.js y NestJS.',
    href: 'https://github.com/ejeoxlac/SIGUM',
    visibility: 'private',
  },
  {
    emoji: '🏘️',
    tag: 'Web App',
    name: 'SCCSC',
    description:
      'Sistema comunitario de Cabimas para registrar y dar seguimiento a necesidades por parroquia, con mapas y paneles de gestión.',
    href: 'https://github.com/ejeoxlac/SCCSC',
    visibility: 'private',
  },
  {
    emoji: '🔥',
    tag: 'Panel interno',
    name: 'SPGAS',
    description:
      'Panel de cobranza y facturación de gas para operación interna. Frontend en Next.js y API en Go con PostgreSQL.',
    href: 'https://github.com/Unity-Developer-speed-89/SPGAS',
    visibility: 'private',
  },
  {
    emoji: '📜',
    tag: 'Web App',
    name: 'PIRC',
    description:
      'Registro civil de nacimientos, defunciones y reconocimientos, con trámites, citas y generación de actas. Laravel.',
    href: 'https://github.com/OsmarRosales/PIRC',
    visibility: 'private',
  },
  {
    emoji: '🆘',
    tag: 'Plataforma',
    name: 'SOS Infancia VE',
    description:
      'Plataforma humanitaria para reportar y buscar menores, con mapa de casos y panel de coordinación. Next.js y Supabase.',
    href: 'https://github.com/Unity-Developer-speed-89/SOSInfanciaVE',
    visibility: 'public',
  },
  {
    emoji: '✦',
    tag: 'En desarrollo',
    name: 'Próximamente',
    description: 'Nuevos proyectos en camino. Estamos trabajando en algo interesante.',
    soon: true,
  },
]

export type SocialLink = {
  type: 'web' | 'github' | 'linkedin' | 'x' | 'instagram' | 'beacons'
  href: string
  label: string
}

export type TeamMember = {
  initials: string
  name: string
  role: string
  badge: string
  badgeVariant: 'teal' | 'gray'
  socials: SocialLink[]
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'BN',
    name: 'Bill Anthony Niño Riera',
    role: 'Líder',
    badge: 'Líder del equipo',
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
    role: 'Asesor',
    badge: 'Asesoría',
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
    role: 'Apoyo',
    badge: 'Soporte',
    badgeVariant: 'gray',
    socials: [
      { type: 'github', href: '#', label: 'GitHub de Osmar Rosales' },
      { type: 'instagram', href: '#', label: 'Instagram de Osmar Rosales' },
      { type: 'linkedin', href: '#', label: 'LinkedIn de Osmar Rosales' },
      { type: 'beacons', href: '#', label: 'Beacons de Osmar Rosales' },
    ],
  },
]

export const ABOUT_TEXT =
  'Somos un equipo de informáticos con el objetivo de mejorar continuamente en el mundo digital. Nos especializamos en el desarrollo de aplicaciones y páginas web, con la mira puesta en construir una base sólida para nuestro crecimiento profesional. Cada proyecto que tomamos es una oportunidad para aprender, innovar y demostrar que la calidad no está reservada solo para las grandes empresas.'
