import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Script from 'next/script'
import Background3D from '@/components/team/Background3D'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({
  weight: ['500', '700'],
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'UDs89 — Technological Services',
  description:
    'UDs89 Technological Services — Equipo de desarrolladores apasionados por construir soluciones digitales con bases sólidas.',
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=localStorage.getItem('theme');var theme=stored==='light'||stored==='dark'?stored:'dark';document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.style.colorScheme=theme;var loc=localStorage.getItem('locale');var locale=loc==='en'||loc==='pt-BR'||loc==='es'?loc:'es';document.documentElement.lang=locale;}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <LanguageProvider>
          <Background3D />
          <div className="site-wrapper">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  )
}
