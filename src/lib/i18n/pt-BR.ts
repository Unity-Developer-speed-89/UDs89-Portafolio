import type { Dictionary } from './types'

export const ptBR: Dictionary = {
  nav: {
    aria: 'Principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    languageAria: 'Trocar idioma',
    items: {
      nosotros: 'Sobre',
      stack: 'Stack',
      proyectos: 'Projetos',
      equipo: 'Equipe',
      contacto: 'Contato',
    },
  },
  theme: {
    toLight: 'Ativar modo claro',
    toDark: 'Ativar modo escuro',
  },
  logo: {
    aria: 'UDs89 — Início',
  },
  hero: {
    eyebrow: 'Technological Services',
    titleBefore: 'Construímos soluções ',
    titleAccent: 'digitais',
    titleAfter: ' que importam',
    desc: 'Somos uma equipe de desenvolvedores apaixonados pelo mundo digital, focados em construir aplicações e sites com bases sólidas para o futuro.',
    ctaProjects: 'Ver projetos',
    ctaTeam: 'Conheça a equipe',
  },
  about: {
    tag: 'Quem somos',
    title: 'Uma equipe, uma visão',
    text: 'Somos uma equipe de informáticos com o objetivo de melhorar continuamente no mundo digital. Nos especializamos no desenvolvimento de aplicações e sites, com o olhar posto em construir uma base sólida para o nosso crescimento profissional. Cada projeto que assumimos é uma oportunidade de aprender, inovar e mostrar que a qualidade não está reservada apenas às grandes empresas.',
    stats: {
      members: 'Integrantes',
      projects: 'Projetos',
      techs: 'Tecnologias',
      dedication: 'Dedicação',
    },
  },
  stack: {
    tag: 'Stack tecnológico',
    title: 'Tecnologias que usamos',
    categories: {
      backend: 'Backend & Frameworks',
      frontend: 'Frontend',
      databases: 'Bancos de dados',
      infra: 'Infraestrutura',
    },
  },
  projects: {
    tag: 'Portfólio',
    title: 'Projetos da equipe',
    public: 'Público',
    private: 'Privado',
    view: 'Ver',
    soonName: 'Em breve',
    soonDesc: 'Novos projetos a caminho. Estamos trabalhando em algo interessante.',
    items: {
      GRAU: {
        tag: 'Sistema acadêmico',
        description:
          'Gestão acadêmica universitária: currículo, matrícula, notas, avaliação docente e relatórios. Next.js, NestJS e PostgreSQL.',
      },
      'Web UPTZ': {
        tag: 'Site',
        description:
          'Site institucional da Universidad Politécnica Territorial del Zulia: oferta acadêmica, serviços estudantis e notícias.',
      },
      SIGUM: {
        tag: 'Web App',
        description:
          'Registro de caminhões de água por paróquia, com dashboard, ficha por veículo e códigos QR. Next.js e NestJS.',
      },
      SCCSC: {
        tag: 'Web App',
        description:
          'Sistema comunitário de Cabimas para registrar e acompanhar necessidades por paróquia, com mapas e painéis de gestão.',
      },
      SPGAS: {
        tag: 'Painel interno',
        description:
          'Painel de cobrança e faturamento de gás para operação interna. Frontend em Next.js e API em Go com PostgreSQL.',
      },
      PIRC: {
        tag: 'Web App',
        description:
          'Registro civil de nascimentos, óbitos e reconhecimentos, com trâmites, agendamentos e geração de certidões. Laravel.',
      },
      'SOS Infancia VE': {
        tag: 'Plataforma',
        description:
          'Plataforma humanitária para reportar e localizar menores, com mapa de casos e painel de coordenação. Next.js e Supabase.',
      },
    },
  },
  team: {
    tag: 'A equipe',
    title: 'Os integrantes',
    members: {
      BN: { role: 'Líder', badge: 'Líder da equipe' },
      DC: { role: 'Assessor', badge: 'Assessoria' },
      OR: { role: 'Apoio', badge: 'Suporte' },
    },
  },
  contact: {
    tag: 'Contato',
    title: 'Vamos conversar?',
    text: 'Estamos abertos a projetos, colaborações e consultas. Conte-nos a sua ideia e a equipe UDs89 responderá o mais rápido possível.',
  },
  footer: {
    linksAria: 'Links da equipe',
  },
}
