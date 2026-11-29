'use client'

import { useEffect, useRef } from 'react'
import { pricingTiers } from '@/lib/data'

export default function Pricing() {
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
      id="pricing"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-2xl mx-auto text-center reveal">
          <div className="inline-flex items-center justify-center gap-2 text-blue-500 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            <span>Transparent Pricing</span>
          </div>
          <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>Simple, honest pricing</h2>
          <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
            Fixed-price projects. No hidden fees. No surprise invoices.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, i) => (
            <div
              key={tier.id}
              className={`reveal relative flex flex-col gap-8 p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                tier.highlight ? 'ring-2 ring-blue-500' : ''
              }`}
              style={{
                backgroundColor: tier.highlight ? 'var(--bg-card-high)' : 'var(--bg-card)',
                borderColor:     tier.highlight ? 'transparent' : 'var(--border-color)',
                boxShadow:       tier.highlight ? '0 20px 60px -10px rgba(59,130,246,0.3)' : 'var(--shadow-card)',
                transitionDelay: `${i * 80}ms`,
              }}
            >
              {/* Popular badge */}
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-grotesk text-xs font-semibold">
                    {tier.badge}
                  </span>
                </div>
              )}

              {/* Tier info */}
              <div className="flex flex-col gap-2">
                <h3 className="font-grotesk text-[22px] font-semibold" style={{ color: 'var(--text-primary)' }}>{tier.name}</h3>
                <p className="font-inter text-[14px]" style={{ color: 'var(--text-muted)' }}>{tier.tagline}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="font-grotesk text-[40px] font-bold tracking-[-0.025em] text-blue-500">{tier.price}</span>
                  <span className="font-inter text-[14px]" style={{ color: 'var(--text-muted)' }}>/ {tier.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <span className="font-inter text-[15px]" style={{ color: 'var(--text-primary)' }}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className={`flex items-center justify-center px-6 py-3 rounded-lg font-grotesk text-[14px] font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  tier.highlight
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
                    : 'border hover:border-blue-500'
                }`}
                style={!tier.highlight ? { backgroundColor: 'var(--bg-card-high)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' } : {}}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Fine print */}
        <p className="text-center font-inter text-[14px] reveal" style={{ color: 'var(--text-subtle)' }}>
          All prices in USD. Need something custom?{' '}
          <a href="#contact" className="text-blue-500 hover:underline" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Let&apos;s talk
          </a>.
        </p>
      </div>
    </section>
  )
}
