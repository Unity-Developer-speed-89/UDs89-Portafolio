import type { Dictionary } from './types'

export const es: Dictionary = {
  nav: {
    aria: 'Principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    languageAria: 'Cambiar idioma',
    items: {
      nosotros: 'Nosotros',
      stack: 'Stack',
      proyectos: 'Proyectos',
      equipo: 'Equipo',
      contacto: 'Contacto',
    },
  },
  theme: {
    toLight: 'Activar modo claro',
    toDark: 'Activar modo oscuro',
  },
  logo: {
    aria: 'UDs89 — Inicio',
  },
  hero: {
    eyebrow: 'Servicios tecnológicos',
    titleBefore: 'Construimos soluciones ',
    titleAccent: 'digitales',
    titleAfter: ' que importan',
    desc: 'Somos un equipo de desarrolladores apasionados por el mundo digital, enfocados en construir aplicaciones y páginas web con bases sólidas para el futuro.',
    ctaProjects: 'Ver proyectos',
    ctaTeam: 'Conoce al equipo',
  },
  about: {
    tag: 'Quiénes somos',
    title: 'Un equipo, una visión',
    text: 'Somos un equipo de informáticos con el objetivo de mejorar continuamente en el mundo digital. Nos especializamos en el desarrollo de aplicaciones y páginas web, con la mira puesta en construir una base sólida para nuestro crecimiento profesional. Cada proyecto que tomamos es una oportunidad para aprender, innovar y demostrar que la calidad no está reservada solo para las grandes empresas.',
    stats: {
      members: 'Integrantes',
      projects: 'Proyectos',
      techs: 'Tecnologías',
      dedication: 'Dedicación',
    },
  },
  stack: {
    tag: 'Stack tecnológico',
    title: 'Tecnologías que usamos',
    categories: {
      backend: 'Backend & Frameworks',
      frontend: 'Frontend',
      databases: 'Bases de datos',
      infra: 'Infraestructura',
    },
  },
  projects: {
    tag: 'Portafolio',
    title: 'Proyectos del equipo',
    public: 'Público',
    private: 'Privado',
    view: 'Ver',
    soonName: 'Próximamente',
    soonDesc: 'Nuevos proyectos en camino. Estamos trabajando en algo interesante.',
    items: {
      GRAU: {
        tag: 'Sistema académico',
        description:
          'Gestión académica universitaria: pensum, matrícula, notas, evaluación docente y reportes. Next.js, NestJS y PostgreSQL.',
      },
      'Web UPTZ': {
        tag: 'Sitio web',
        description:
          'Sitio institucional de la Universidad Politécnica Territorial del Zulia: oferta académica, servicios estudiantiles y noticias.',
      },
      SIGUM: {
        tag: 'Web App',
        description:
          'Registro de camiones de agua por parroquia, con dashboard, ficha por vehículo y códigos QR. Next.js y NestJS.',
      },
      SCCSC: {
        tag: 'Web App',
        description:
          'Sistema comunitario de Cabimas para registrar y dar seguimiento a necesidades por parroquia, con mapas y paneles de gestión.',
      },
      SPGAS: {
        tag: 'Panel interno',
        description:
          'Panel de cobranza y facturación de gas para operación interna. Frontend en Next.js y API en Go con PostgreSQL.',
      },
      PIRC: {
        tag: 'Web App',
        description:
          'Registro civil de nacimientos, defunciones y reconocimientos, con trámites, citas y generación de actas. Laravel.',
      },
      'SOS Infancia VE': {
        tag: 'Plataforma',
        description:
          'Plataforma humanitaria para reportar y buscar menores, con mapa de casos y panel de coordinación. Next.js y Supabase.',
      },
    },
  },
  team: {
    tag: 'El equipo',
    title: 'Los integrantes',
    members: {
      BN: { role: 'Líder', badge: 'Líder del equipo' },
      DC: { role: 'Asesor', badge: 'Asesoría' },
      OR: { role: 'Apoyo', badge: 'Soporte' },
    },
  },
  contact: {
    tag: 'Contacto',
    title: '¿Hablamos?',
    text: 'Estamos abiertos a proyectos, colaboraciones y consultas. Cuéntanos tu idea y el equipo UDs89 te responderá lo antes posible.',
  },
  footer: {
    linksAria: 'Enlaces del equipo',
  },
}
