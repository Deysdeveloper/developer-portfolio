'use client'

import { useEffect, useRef } from 'react'
import { services } from '@/lib/data'

export default function Services() {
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
      id="services"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-2xl reveal">
          <div className="inline-flex items-center gap-2 text-blue-500 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            <span>Capabilities</span>
          </div>
          <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>Our Services</h2>
          <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
            End-to-end engineering tailored for startups &amp; growing companies. Zero bloated hierarchies, pure engineering precision.
          </p>
        </div>

        {/* 4-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.id}
              className="reveal group flex flex-col justify-between p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor:     'var(--border-color)',
                boxShadow:       'var(--shadow-card)',
                transitionDelay: `${i * 60}ms`,
              }}
            >
              <div className="flex flex-col gap-5">
                <div className={`w-14 h-14 rounded-xl ${s.iconBg} flex items-center justify-center ${s.iconColor} group-hover:scale-110 transition-transform`}>
                  <ServiceIcon name={s.icon} />
                </div>
                <h3 className="font-grotesk text-[22px] font-semibold tracking-[-0.015em]" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
                <p className="font-inter text-[16px] leading-[24px]" style={{ color: 'var(--text-muted)' }}>{s.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-6">
                {s.tags.map((t) => (
                  <span
                    key={t.label}
                    className={`px-2.5 py-1 rounded font-mono text-xs ${t.color} border`}
                    style={{ backgroundColor: 'var(--tag-bg)', borderColor: 'var(--border-color)' }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceIcon({ name }: { name: string }) {
  const cls = 'text-[32px] w-8 h-8'
  switch (name) {
    case 'language':        return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    case 'android':         return <svg className={cls} viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 11.48l1.94-3.36a.4.4 0 0 0-.62-.48l-1.97 3.4A11.42 11.42 0 0 0 12 10.1c-1.75 0-3.4.37-4.95 1.04L5.08 7.68a.4.4 0 1 0-.62.48l1.94 3.36A10.5 10.5 0 0 0 1.5 19h21a10.5 10.5 0 0 0-4.9-7.52zM7.5 17a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm9 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>
    case 'design_services': return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    case 'security':        return <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    default:                return null
  }
}
