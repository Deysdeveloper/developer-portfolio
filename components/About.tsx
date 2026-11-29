'use client'

import { useEffect, useRef } from 'react'
import { team, aboutStats } from '@/lib/data'

export default function About() {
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
      id="about"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-2xl reveal">
          <div className="inline-flex items-center gap-2 text-blue-500 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>The Team</span>
          </div>
          <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>About Us</h2>
          <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
            We are two senior engineers who left big tech to build a boutique studio that ships faster and collaborates more directly than any traditional agency.
          </p>
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-6">
          {aboutStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 p-6 rounded-2xl border text-center"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-card)' }}
            >
              <span className="font-grotesk text-[40px] font-bold text-blue-500 tracking-[-0.025em]">{s.value}</span>
              <span className="font-inter text-[14px]" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="reveal group flex flex-col gap-6 p-8 rounded-2xl border hover:-translate-y-1 transition-all duration-300"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor:     'var(--border-color)',
                boxShadow:       'var(--shadow-card)',
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div className="flex items-start gap-4">
                {/* Avatar placeholder */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/30 to-indigo-500/30 border flex items-center justify-center flex-shrink-0" style={{ borderColor: 'var(--border-color)' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-blue-400">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  {/* TODO: replace with <Image src={member.avatar} … /> */}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-grotesk text-[22px] font-semibold tracking-[-0.015em]" style={{ color: 'var(--text-primary)' }}>{member.name}</h3>
                  <p className="font-grotesk text-[14px] font-semibold tracking-[0.04em] text-blue-500 uppercase">{member.role}</p>
                </div>
              </div>

              <p className="font-inter text-[16px] leading-[24px]" style={{ color: 'var(--text-muted)' }}>{member.bio}</p>

              <div className="flex flex-wrap gap-2">
                {member.skills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded font-mono text-xs text-indigo-400 border"
                    style={{ backgroundColor: 'var(--tag-bg)', borderColor: 'var(--border-color)' }}
                  >
                    {sk}
                  </span>
                ))}
              </div>

              {/* Social links */}
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                {[
                  { href: member.social.github,   icon: 'github'   },
                  { href: member.social.linkedin,  icon: 'linkedin' },
                  { href: member.social.twitter,   icon: 'twitter'  },
                ].map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.icon}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors hover:text-blue-500 hover:border-blue-500"
                    style={{ backgroundColor: 'var(--bg-card-high)', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'github':   return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
    case 'linkedin': return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
    case 'twitter':  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
    default: return null
  }
}
