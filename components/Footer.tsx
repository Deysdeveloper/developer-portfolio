'use client'

import { siteConfig, footerLinks } from '@/lib/data'

export default function Footer() {
  const year = 2026

  return (
    <footer
      className="w-full px-6 lg:px-12 py-12 border-t"
      style={{ backgroundColor: 'var(--bg-card-lowest)', borderColor: 'var(--border-color)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <a href="#" className="font-grotesk text-[22px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Twin<span className="text-blue-500">Stack</span>
            </a>
            <p className="font-inter text-[15px] leading-[24px] max-w-xs" style={{ color: 'var(--text-muted)' }}>
              Two senior engineers building fast, beautiful digital products. Zero agency bloat.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-2">
              {Object.entries(siteConfig.social).map(([platform, href]) => (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platform}
                  className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors hover:text-blue-500 hover:border-blue-500"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                >
                  <SocialIcon name={platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Services links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-grotesk text-[12px] font-semibold tracking-[0.06em] uppercase" style={{ color: 'var(--text-subtle)' }}>Services</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.services.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-inter text-[15px] hover:text-blue-500 transition-colors" style={{ color: 'var(--text-muted)' }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-grotesk text-[12px] font-semibold tracking-[0.06em] uppercase" style={{ color: 'var(--text-subtle)' }}>Company</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-inter text-[15px] hover:text-blue-500 transition-colors" style={{ color: 'var(--text-muted)' }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <p className="font-inter text-[14px]" style={{ color: 'var(--text-subtle)' }}>
            © {year} TwinStack. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service'].map((l) => (
              <a
                key={l}
                href="#"
                className="font-inter text-[14px] hover:text-blue-500 transition-colors"
                style={{ color: 'var(--text-subtle)' }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'twitter':  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
    case 'github':   return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
    case 'linkedin': return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
    case 'dribbble': return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>
    default: return null
  }
}
