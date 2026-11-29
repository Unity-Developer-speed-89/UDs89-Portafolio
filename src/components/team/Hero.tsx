'use client'

import Section from './Section'

const TRACES = [
  { id: 'hero-trace-1', d: 'M40 60H200V140H320V240', duration: 18, delay: 0 },
  { id: 'hero-trace-2', d: 'M120 140V280H280V360', duration: 16, delay: 2.2 },
  { id: 'hero-trace-3', d: 'M60 200H160V320', duration: 14, delay: 0.8 },
  { id: 'hero-trace-4', d: 'M240 80H360V180', duration: 13, delay: 3.6 },
] as const

const NODES = [
  [200, 60],
  [200, 140],
  [320, 140],
  [320, 240],
  [120, 140],
  [120, 280],
  [280, 280],
  [160, 200],
  [360, 80],
] as const

function CircuitGraphic() {
  return (
    <div className="hero__circuit" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="hero-circuit-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="hero__circuit-traces" stroke="#00D4C8" strokeWidth="1">
          {TRACES.map((trace) => (
            <path key={trace.id} id={trace.id} d={trace.d} />
          ))}
        </g>

        <g className="hero__circuit-flow" stroke="#00D4C8" fill="none">
          {TRACES.map((trace) => (
            <path
              key={`flow-${trace.id}`}
              d={trace.d}
              style={{
                animationDuration: `${trace.duration}s`,
                animationDelay: `${trace.delay}s`,
              }}
            />
          ))}
        </g>

        <g className="hero__circuit-particles" filter="url(#hero-circuit-glow)">
          {TRACES.flatMap((trace) =>
            [0, 0.5].map((phase) => (
              <circle
                key={`${trace.id}-${phase}`}
                r="2.6"
                fill="#00D4C8"
                className="hero__circuit-dot"
              >
                <animateMotion
                  dur={`${trace.duration}s`}
                  begin={`${trace.delay - trace.duration * phase}s`}
                  repeatCount="indefinite"
                  rotate="0"
                >
                  <mpath href={`#${trace.id}`} />
                </animateMotion>
              </circle>
            )),
          )}
        </g>

        <g className="hero__circuit-nodes" fill="#00D4C8">
          {NODES.map(([cx, cy], i) => (
            <circle
              key={`${cx}-${cy}`}
              className="hero__circuit-node"
              cx={cx}
              cy={cy}
              r="4"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
        </g>

        <g fill="#00D4C8" opacity="0.08">
          <rect x="185" y="125" width="30" height="18" rx="2" />
          <rect x="105" y="185" width="30" height="18" rx="2" />
          <rect x="305" y="225" width="30" height="18" rx="2" />
          <rect x="265" y="265" width="30" height="18" rx="2" />
        </g>
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <Section id="hero" className="hero section">
      <CircuitGraphic />
      <div className="container hero__content">
        <p className="eyebrow">
          <span className="eyebrow__line" />
          Technological Services
        </p>
        <h1 className="hero__title">
          Construimos soluciones <span className="text-accent">digitales</span> que importan
        </h1>
        <p className="hero__desc">
          Somos un equipo de desarrolladores apasionados por el mundo digital, enfocados en
          construir aplicaciones y páginas web con bases sólidas para el futuro.
        </p>
        <div className="hero__actions">
          <a href="#proyectos" className="btn btn--primary">
            Ver proyectos
          </a>
          <a href="#equipo" className="btn btn--ghost">
            Conoce al equipo
          </a>
        </div>
      </div>
    </Section>
  )
}
