import type { Dictionary } from './types'

export const en: Dictionary = {
  nav: {
    aria: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    languageAria: 'Change language',
    items: {
      nosotros: 'About',
      stack: 'Stack',
      proyectos: 'Projects',
      equipo: 'Team',
      contacto: 'Contact',
    },
  },
  theme: {
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  logo: {
    aria: 'UDs89 — Home',
  },
  hero: {
    eyebrow: 'Technological Services',
    titleBefore: 'We build ',
    titleAccent: 'digital',
    titleAfter: ' solutions that matter',
    desc: 'We are a team of developers passionate about the digital world, focused on building applications and websites with solid foundations for the future.',
    ctaProjects: 'View projects',
    ctaTeam: 'Meet the team',
  },
  about: {
    tag: 'Who we are',
    title: 'One team, one vision',
    text: 'We are a team of computer scientists committed to getting better every day in the digital world. We specialize in building applications and websites, with our sights set on a solid foundation for professional growth. Every project we take on is a chance to learn, innovate, and prove that quality is not reserved for large companies.',
    stats: {
      members: 'Members',
      projects: 'Projects',
      techs: 'Technologies',
      dedication: 'Dedication',
    },
  },
  stack: {
    tag: 'Tech stack',
    title: 'Technologies we use',
    categories: {
      backend: 'Backend & Frameworks',
      frontend: 'Frontend',
      databases: 'Databases',
      infra: 'Infrastructure',
    },
  },
  projects: {
    tag: 'Portfolio',
    title: 'Team projects',
    public: 'Public',
    private: 'Private',
    view: 'View',
    soonName: 'Coming soon',
    soonDesc: 'New projects are on the way. We are working on something interesting.',
    items: {
      GRAU: {
        tag: 'Academic system',
        description:
          'University academic management: curriculum, enrollment, grades, faculty evaluation, and reports. Next.js, NestJS, and PostgreSQL.',
      },
      'Web UPTZ': {
        tag: 'Website',
        description:
          'Institutional site of the Universidad Politécnica Territorial del Zulia: academic offering, student services, and news.',
      },
      SIGUM: {
        tag: 'Web App',
        description:
          'Water-truck registry by parish, with a dashboard, vehicle profile, and QR codes. Next.js and NestJS.',
      },
      SCCSC: {
        tag: 'Web App',
        description:
          'Community system for Cabimas to record and follow up on parish needs, with maps and management dashboards.',
      },
      SPGAS: {
        tag: 'Internal panel',
        description:
          'Internal billing and collection panel for gas operations. Next.js frontend and Go API with PostgreSQL.',
      },
      PIRC: {
        tag: 'Web App',
        description:
          'Civil registry of births, deaths, and recognitions, with procedures, appointments, and certificate generation. Laravel.',
      },
      'SOS Infancia VE': {
        tag: 'Platform',
        description:
          'Humanitarian platform to report and search for missing children, with a case map and coordination panel. Next.js and Supabase.',
      },
    },
  },
  team: {
    tag: 'The team',
    title: 'Members',
    members: {
      BN: { role: 'Lead', badge: 'Team lead' },
      DC: { role: 'Advisor', badge: 'Advisory' },
      OR: { role: 'Support', badge: 'Support' },
    },
  },
  contact: {
    tag: 'Contact',
    title: 'Shall we talk?',
    text: 'We are open to projects, collaborations, and inquiries. Tell us your idea and the UDs89 team will get back to you as soon as possible.',
  },
  footer: {
    linksAria: 'Team links',
  },
}
