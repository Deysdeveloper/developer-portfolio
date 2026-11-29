'use client'

import { useEffect, useRef } from 'react'
import { siteConfig, heroMetrics } from '@/lib/data'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative w-full overflow-hidden px-6 lg:px-12 py-16 lg:py-24 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[140px] pointer-events-none" style={{ backgroundColor: 'var(--ambient-glow-1)' }} />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] rounded-full blur-[160px] pointer-events-none" style={{ backgroundColor: 'var(--ambient-glow-2)' }} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* ─── Left: Copy ─────────────────────────────────── */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Availability badge */}
          <div
            className="reveal inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full border shadow-sm backdrop-blur-md"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-grotesk text-[12px] font-semibold uppercase tracking-[0.06em] text-blue-500">
              {siteConfig.availability}
            </span>
          </div>

          {/* Headline */}
          <h1
            className="reveal font-grotesk text-[36px] lg:text-[56px] font-bold leading-[1.15] tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            We build fast, beautiful{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
              websites&nbsp;&amp;&nbsp;mobile apps
            </span>{' '}
            for your business
          </h1>

          {/* Sub-heading */}
          <p className="reveal font-inter text-[18px] leading-[28px] tracking-[-0.005em] max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            {siteConfig.description}
          </p>

          {/* CTAs */}
          <div className="reveal flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-grotesk text-[14px] font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>View Our Work</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border font-grotesk text-[14px] font-semibold hover:border-blue-500 transition-all shadow-sm"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
            >
              Get a Free Quote
            </a>
          </div>

          {/* Metric pills */}
          <div className="reveal flex flex-wrap items-center gap-3 pt-2">
            {heroMetrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md shadow-sm"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
              >
                <span className="text-blue-500 text-[18px]">
                  {m.icon === 'verified' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
                  {m.icon === 'bolt'     && <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.09 12.57h7.41L10 22l9.91-10.57h-7.41z"/></svg>}
                  {m.icon === 'star'     && <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
                </span>
                <span className="font-grotesk text-[12px] font-semibold tracking-[0.06em]" style={{ color: 'var(--text-primary)' }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Right: Device mockup ────────────────────────── */}
        <div className="reveal lg:col-span-5 relative flex items-center justify-center min-h-[460px]">
          {/* Radial glow behind mockup */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />

          {/* Laptop card */}
          <div
            className="relative w-full max-w-[480px] rounded-2xl p-3 shadow-2xl backdrop-blur-xl border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center justify-between px-3 py-2 rounded-xl mb-3"
              style={{ backgroundColor: 'var(--bg-card-lowest)' }}
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div
                className="font-mono text-xs px-2.5 py-0.5 rounded border"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-subtle)' }}
              >
                twinstack.cloud/analytics
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-subtle)' }}>
                <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
              </svg>
            </div>

            {/* Dashboard UI */}
            <div
              className="p-4 rounded-xl flex flex-col gap-4 border"
              style={{ backgroundColor: 'var(--bg-card-lowest)', borderColor: 'var(--border-color)' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-grotesk text-[12px] font-semibold tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>Live Ecosystem Velocity</p>
                  <h4 className="font-grotesk text-[22px] font-semibold" style={{ color: 'var(--text-primary)' }}>$184,920.40</h4>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-400 font-mono text-xs font-semibold">+28.4%</span>
              </div>

              {/* Chart */}
              <div
                className="w-full h-24 rounded-lg p-2 flex items-end border"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
              >
                <svg className="w-full h-full overflow-visible" viewBox="0 0 300 80">
                  <defs>
                    <linearGradient id="cg" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45"/>
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <path d="M 0,60 Q 40,20 80,45 T 160,25 T 230,10 T 300,30 L 300,80 L 0,80 Z" fill="url(#cg)"/>
                  <path d="M 0,60 Q 40,20 80,45 T 160,25 T 230,10 T 300,30" fill="none" stroke="#3B82F6" strokeLinecap="round" strokeWidth="2.5"/>
                  <circle cx="230" cy="10" r="4" fill="#3B82F6" className="animate-pulse"/>
                </svg>
              </div>

              {/* Metric grid */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'API Latency',  value: '24ms',   color: 'text-blue-500'  },
                  { label: 'Throughput',   value: '99.98%', color: 'text-indigo-400' },
                ].map((m) => (
                  <div key={m.label} className="p-2.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
                    <span className="font-grotesk text-[12px] font-semibold tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>{m.label}</span>
                    <p className={`font-grotesk text-[22px] font-semibold ${m.color}`}>{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Phone overlay */}
          <div
            className="absolute -bottom-8 -right-2 sm:-right-4 w-52 sm:w-56 rounded-3xl p-3 shadow-2xl backdrop-blur-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300 border"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            <div className="w-16 h-3 rounded-full mx-auto mb-3" style={{ backgroundColor: 'var(--bg-card-lowest)' }} />
            <div className="p-3 rounded-2xl flex flex-col gap-3 border" style={{ backgroundColor: 'var(--bg-card-lowest)', borderColor: 'var(--border-color)' }}>
              <div className="flex items-center justify-between">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Auth 2.0</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20">
                <p className="font-grotesk text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>Biometrics Verified</p>
                <p className="font-mono text-xs text-blue-400">Key: 0x9F4B...D8</p>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
                <div className="w-7 h-7 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-grotesk text-[12px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>Instant Node Sync</p>
                  <p className="font-inter text-[11px]" style={{ color: 'var(--text-muted)' }}>0.14s ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
