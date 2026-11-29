import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/providers/ThemeProvider'
import './globals.css'

/* ─── Fonts (from Stitch design system) ─────────────────────── */
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

/* ─── SEO metadata ───────────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'TwinStack — Full-Stack Development Agency',
  description:
    'Two senior engineers crafting high-performance websites & mobile apps from concept to launch. Zero agency bloat, 100% direct collaboration.',
  metadataBase: new URL('https://twinstack.dev'),
  openGraph: {
    title: 'TwinStack — Full-Stack Development Agency',
    description:
      'Two senior engineers. High-performance digital products. Zero agency bloat.',
    type: 'website',
    siteName: 'TwinStack',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TwinStack — Full-Stack Development Agency',
    description: 'Two senior engineers. High-performance digital products. Zero agency bloat.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-smooth"
    >
      <body
        className={`
          ${spaceGrotesk.variable}
          ${inter.variable}
          ${jetbrainsMono.variable}
          font-inter antialiased
        `}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
