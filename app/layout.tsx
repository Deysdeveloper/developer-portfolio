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
  title: 'TwinStack — Mobile, Web and AI Development',
  description:
    'TwinStack is a two-developer team in Bengaluru. Debojyoti Dey builds native Android apps & health-tech products. Kshitij Dixit builds full-stack web platforms & AI-powered dashboards.',
  metadataBase: new URL('https://twinstack.dev'),
  openGraph: {
    title: 'TwinStack — Mobile, Web and AI Development',
    description:
      'Two developers in Bengaluru building native Android apps, full-stack web platforms, and AI-powered products.',
    type: 'website',
    siteName: 'TwinStack',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TwinStack — Mobile, Web and AI Development',
    description:
      'Two developers in Bengaluru building native Android apps, full-stack web platforms, and AI-powered products.',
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
