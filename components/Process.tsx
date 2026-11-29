'use client'

import { useEffect, useRef } from 'react'
import { processSteps } from '@/lib/data'

export default function Process() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="process"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-2xl reveal">
          <div className="inline-flex items-center gap-2 text-blue-500 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            <span>How We Work</span>
          </div>
          <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>Our Process</h2>
          <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
            A battle-tested four-step process that delivers on time, every time.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((s, i) => (
            <div
              key={s.step}
              className="reveal relative flex flex-col gap-5 p-8 rounded-2xl border group hover:-translate-y-1 transition-all duration-300"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor:     'var(--border-color)',
                boxShadow:       'var(--shadow-card)',
                transitionDelay: `${i * 80}ms`,
              }}
            >
              {/* Step number */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[42px] font-bold text-blue-500/20 leading-none select-none">{s.step}</span>
                <div className="w-11 h-11 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                  <ProcessIcon name={s.icon} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-grotesk text-[22px] font-semibold tracking-[-0.015em]" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
                <p className="font-inter text-[16px] leading-[24px]" style={{ color: 'var(--text-muted)' }}>{s.description}</p>
              </div>
              {/* Connector line (not on last) */}
              {i < processSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-px bg-gradient-to-r from-blue-500/40 to-indigo-500/40 z-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessIcon({ name }: { name: string }) {
  switch (name) {
    case 'lightbulb':     return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>
    case 'design_services': return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    case 'code':          return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
    case 'rocket_launch': return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
    default: return null
  }
}
