'use client'

import { useState, useEffect, useRef } from 'react'
import { projects } from '@/lib/data'

const FILTERS = [
  { label: 'All',    value: 'all'    },
  { label: 'Web',    value: 'web'    },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Design', value: 'design' },
]

export default function Work() {
  const [active, setActive] = useState('all')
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
            <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>Recent products engineered for ambitious founders</p>
          </div>

          {/* Filter tabs */}
          <div
            className="flex items-center gap-2 p-1.5 rounded-xl border self-start md:self-auto"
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
                className={`px-4 py-2 rounded-lg font-grotesk text-[14px] font-semibold transition-all ${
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
            <div
              key={p.id}
              className="group flex flex-col rounded-2xl overflow-hidden border hover:-translate-y-1.5 transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-card)' }}
            >
              {/* Preview banner */}
              <div
                className="relative h-60 w-full p-6 flex flex-col justify-between overflow-hidden border-b"
                style={{ backgroundColor: 'var(--bg-card-lowest)', borderColor: 'var(--border-color)' }}
              >
                <div className={`absolute -right-10 -bottom-10 w-64 h-64 ${p.blobColor} rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500`} />
                <div className="flex items-center justify-between relative z-10">
                  <span
                    className={`px-3 py-1 rounded-full border ${p.badgeColor} font-mono text-xs font-semibold backdrop-blur-md`}
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                  >
                    {p.badge}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors group-hover:text-blue-500"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                    </svg>
                  </div>
                </div>

                {/* Metric widget */}
                <div
                  className="relative z-10 backdrop-blur-md rounded-xl p-4 flex items-center justify-between border"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                >
                  <div>
                    <p className="font-inter text-xs" style={{ color: 'var(--text-muted)' }}>{p.metric.label}</p>
                    <p className="font-grotesk text-[22px] font-semibold" style={{ color: 'var(--text-primary)' }}>{p.metric.value}</p>
                  </div>
                  {/* Mini bar chart */}
                  <div className="h-10 w-28 flex items-end gap-1">
                    {[40, 60, 45, 90, 70, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm"
                        style={{
                          height: `${h}%`,
                          backgroundColor: i === 5 ? '#6366F1' : `rgba(59,130,246,${h / 100 * 0.8 + 0.2})`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Card details */}
              <div className="p-8 flex flex-col gap-4">
                <h3 className="font-grotesk text-[22px] font-semibold tracking-[-0.015em]" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                <p className="font-inter text-[16px] leading-[24px]" style={{ color: 'var(--text-muted)' }}>{p.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
