'use client'

import { useState, useEffect, useRef } from 'react'
import { projects } from '@/lib/data'

const FILTERS = [
  { label: 'All',    value: 'all'    },
  { label: 'Web',    value: 'web'    },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Design', value: 'design' },
] as const

type FilterValue = (typeof FILTERS)[number]['value']

export default function Work() {
  const [active, setActive] = useState<FilterValue>('all')
  const ref = useRef<HTMLElement>(null)

  const filtered = active === 'all'
    ? projects
    : projects.filter((p) => p.category.includes(active))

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
      id="work"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header + filter row */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-indigo-400 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              <span>Portfolio</span>
            </div>
            <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>Selected Work</h2>
            <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
              Real apps, platforms, and client deliverables built by Debojyoti Dey and Kshitij Dixit.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl border self-start md:self-auto"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={active === f.value}
                onClick={() => setActive(f.value)}
                className={`px-4 py-2 rounded-lg font-grotesk text-[14px] font-semibold transition-all cursor-pointer ${
                  active === f.value
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow'
                    : 'hover:text-blue-500'
                }`}
                style={active !== f.value ? { color: 'var(--text-muted)' } : {}}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col rounded-2xl overflow-hidden border hover:-translate-y-1.5 transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-card)' }}
            >
              {/* Preview banner */}
              <div
                className="relative h-56 w-full p-6 flex flex-col justify-between overflow-hidden border-b"
                style={{ backgroundColor: 'var(--bg-card-lowest)', borderColor: 'var(--border-color)' }}
              >
                <div className={`absolute -right-10 -bottom-10 w-64 h-64 ${p.blobColor} rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500`} />
                <div className="flex items-center justify-between gap-2 relative z-10">
                  <span
                    className={`px-3 py-1 rounded-full border ${p.badgeColor} font-mono text-xs font-semibold backdrop-blur-md`}
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                  >
                    {p.badge}
                  </span>
                  {p.link ? (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} — ${p.link.label}`}
                      className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors hover:text-blue-500 hover:border-blue-500"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                      </svg>
                    </a>
                  ) : (
                    <div
                      className="w-8 h-8 rounded-full border flex items-center justify-center"
                      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                      title="In active client development"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Project highlight widget */}
                <div
                  className="relative z-10 backdrop-blur-md rounded-xl p-4 flex items-center justify-between gap-4 border"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                >
                  <div className="min-w-0">
                    <p className="font-inter text-xs" style={{ color: 'var(--text-muted)' }}>{p.metric.label}</p>
                    <p className="font-grotesk text-[20px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{p.metric.value}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-inter text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>Built by</p>
                    <p className="font-grotesk text-[13px] font-semibold text-blue-500">{p.author}</p>
                  </div>
                </div>
              </div>

              {/* Card details */}
              <div className="p-8 flex flex-col gap-4 flex-1">
                <h3 className="font-grotesk text-[22px] font-semibold tracking-[-0.015em]" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <p className="font-inter text-[16px] leading-[24px]" style={{ color: 'var(--text-muted)' }}>{p.description}</p>

                {p.highlights && p.highlights.length > 0 && (
                  <ul className="flex flex-col gap-1.5 pl-4 list-disc font-inter text-[14px]" style={{ color: 'var(--text-muted)' }}>
                    {p.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                  {p.tags.map((t) => (
                    <span
                      key={t.label}
                      className={`px-2.5 py-1 rounded font-mono text-xs ${t.color} border`}
                      style={{ backgroundColor: 'var(--tag-bg)', borderColor: 'var(--border-color)' }}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>

                {p.link && (
                  <div className="pt-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-grotesk text-[14px] font-semibold text-blue-500 hover:underline"
                    >
                      <span>{p.link.label}</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
