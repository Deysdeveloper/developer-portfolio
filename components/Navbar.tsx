'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { navLinks } from '@/lib/data'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled]     = useState(false)
  const { theme, setTheme }         = useTheme()

  // React 19 safe hydration check without cascading render
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  const isDark      = theme === 'dark'

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-shadow"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor:     'var(--border-color)',
        boxShadow:       scrolled ? '0 4px 24px rgba(0,0,0,0.12)' : 'none',
      }}
    >
      {/* ─── Desktop bar ─────────────────────────────────────────── */}
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          aria-label="TwinStack home"
        >
          <span
            className="font-grotesk text-[22px] font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Twin<span className="text-blue-500">Stack</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase transition-colors hover:text-blue-500"
              style={{ color: 'var(--text-muted)' }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          {mounted ? (
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor:     'var(--border-color)',
                color:           'var(--text-primary)',
              }}
            >
              {isDark ? (
                // Sun icon — click to go light
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
                  <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                // Moon icon — click to go dark
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-500">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
          ) : (
            <div className="w-10 h-10 rounded-full border opacity-0" />
          )}

          {/* CTA */}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
            className="hidden sm:inline-flex items-center justify-center font-grotesk text-[14px] font-semibold text-white px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-[0_0_24px_-4px_rgba(77,142,255,0.6)] hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Get a Free Quote
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor:     'var(--border-color)',
              color:           'var(--text-primary)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6"  x2="6"  y2="18"/>
                  <line x1="6"  y1="6"  x2="18" y2="18"/>
                </>
              ) : (
                <>
                  <line x1="3" y1="6"  x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* ─── Mobile drawer ───────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="lg:hidden backdrop-blur-xl border-b px-6 py-6"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="flex items-center gap-3 px-3 py-3 rounded-lg font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase transition-colors hover:text-blue-500 text-left cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 mt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                className="flex items-center justify-center font-grotesk text-[14px] font-semibold text-white px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:brightness-110 transition-all"
              >
                Get a Free Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
