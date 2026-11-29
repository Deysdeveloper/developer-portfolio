'use client'

import { useEffect, useRef } from 'react'
import { techStack } from '@/lib/data'

export default function TechStack() {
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
      id="techstack"
      ref={ref}
      className="w-full px-6 lg:px-12 py-16 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="reveal text-center">
          <p className="font-grotesk text-[14px] font-semibold tracking-[0.06em] uppercase" style={{ color: 'var(--text-subtle)' }}>
            Technologies we work with
          </p>
        </div>
        <div className="reveal flex flex-wrap justify-center gap-3">
          {techStack.map((t, i) => {
            const Icon = t.icon
            return (
              <div
                key={t.label}
                className="group inline-flex items-center gap-[10px] h-11 px-4 py-2.5 rounded-full border cursor-default transition-all duration-200 hover:-translate-y-1 hover:!border-blue-500/70 dark:hover:!border-blue-400/70 hover:shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor:     'var(--border-color)',
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                <Icon
                  size={20}
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${t.iconClass || ''}`}
                  style={t.iconColor ? { color: t.iconColor } : undefined}
                  aria-hidden="true"
                />
                <span className={`font-mono text-sm font-medium leading-none ${t.color}`}>
                  {t.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
