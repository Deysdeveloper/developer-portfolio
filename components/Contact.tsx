'use client'

import { useState, useRef, useEffect } from 'react'
import { siteConfig } from '@/lib/data'

type FormData = {
  name:    string
  email:   string
  budget:  string
  message: string
  _honey:  string
}

type Errors = Partial<Record<keyof FormData, string>>

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000+',
  'Ongoing retainer',
]

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [form, setForm]       = useState<FormData>({ name: '', email: '', budget: '', message: '', _honey: '' })
  const [errors, setErrors]   = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [apiError, setApiError] = useState('')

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

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSending(true)
    setApiError('')

    try {
      // 1. Send via our Next.js API route (Gmail SMTP / Web3Forms)
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          email:   form.email,
          budget:  form.budget,
          message: form.message,
          _honey:  form._honey,
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setSuccess(true)
        setForm({ name: '', email: '', budget: '', message: '', _honey: '' })
        return
      }

      // 2. Zero-config browser fallback via FormSubmit -> twinstackagency@gmail.com
      if (data.fallback === 'formsubmit') {
        const target = data.target || siteConfig.email
        const fsRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name:      form.name,
            email:     form.email,
            budget:    form.budget || 'Not specified',
            message:   form.message,
            _subject:  `New Project Query from ${form.name} — TwinStack`,
            _replyto:  form.email,
            _template: 'table',
            _captcha:  'false',
          }),
        })

        const fsData = await fsRes.json()
        if (fsRes.ok && (fsData.success === true || fsData.success === 'true')) {
          setSuccess(true)
          setForm({ name: '', email: '', budget: '', message: '', _honey: '' })
          return
        }

        setApiError(
          fsData.message ||
          `Could not send automatically right now. Please email us directly at ${siteConfig.email}.`
        )
        return
      }

      setApiError(data.error || `Something went wrong. Please email us at ${siteConfig.email}.`)
    } catch {
      setApiError(`Network error. Please try again or email ${siteConfig.email} directly.`)
    } finally {
      setSending(false)
    }
  }

  const directLinks = [
    {
      icon:  'mail',
      label: 'Email · Direct Inbox',
      value: siteConfig.email,
      href:  `mailto:${siteConfig.email}`,
      external: false,
    },
    {
      icon:  'linkedin',
      label: 'LinkedIn · Android & Health Tech',
      value: 'Message Debojyoti on LinkedIn',
      href:  siteConfig.teamLinks.debojyoti.linkedin,
      external: true,
    },
    {
      icon:  'linkedin',
      label: 'LinkedIn · Full-Stack & AI/NLP',
      value: 'Message Kshitij on LinkedIn',
      href:  siteConfig.teamLinks.kshitij.linkedin,
      external: true,
    },
    {
      icon:  'github',
      label: 'GitHub · Debojyoti & Kshitij',
      value: 'github.com/Deysdeveloper',
      href:  siteConfig.teamLinks.debojyoti.github,
      external: true,
    },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="w-full px-6 lg:px-12 py-20 border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: info */}
        <div className="flex flex-col gap-8 reveal">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-blue-500 font-grotesk text-[14px] font-semibold tracking-[0.04em] uppercase">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>Get in Touch · {siteConfig.location}</span>
            </div>
            <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>
              Have a product to build?
            </h2>
            <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
              Tell us what you need and which of us fits best. Queries go directly to{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-500 hover:underline font-medium">
                {siteConfig.email}
              </a>
              , and we&apos;ll reply with an approach and timeline.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {directLinks.map((c) => (
              <a
                key={c.value}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-4 rounded-xl border hover:border-blue-500 transition-colors group"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <ContactIcon name={c.icon} />
                </div>
                <div>
                  <p className="font-grotesk text-[12px] font-semibold tracking-[0.06em] uppercase" style={{ color: 'var(--text-subtle)' }}>{c.label}</p>
                  <p className="font-inter text-[16px]" style={{ color: 'var(--text-primary)' }}>{c.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div
          className="reveal p-8 rounded-2xl border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', boxShadow: 'var(--shadow-card)' }}
        >
          {success ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h3 className="font-grotesk text-[22px] font-semibold" style={{ color: 'var(--text-primary)' }}>Message sent!</h3>
              <p className="font-inter text-[16px]" style={{ color: 'var(--text-muted)' }}>
                Your query has been sent to <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{siteConfig.email}</span>. We&apos;ll reply with an approach and timeline shortly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-2 font-grotesk text-[14px] font-semibold text-blue-500 hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={form._honey}
                onChange={(e) => setForm((p) => ({ ...p, _honey: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="font-grotesk text-[14px] font-semibold tracking-[0.04em]" style={{ color: 'var(--text-primary)' }} htmlFor="name">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border font-inter text-[16px] outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor:     errors.name ? '#EF4444' : 'var(--input-border)',
                      color:           'var(--text-primary)',
                    }}
                  />
                  {errors.name && <p className="font-inter text-[13px] text-red-500">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-grotesk text-[14px] font-semibold tracking-[0.04em]" style={{ color: 'var(--text-primary)' }} htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border font-inter text-[16px] outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor:     errors.email ? '#EF4444' : 'var(--input-border)',
                      color:           'var(--text-primary)',
                    }}
                  />
                  {errors.email && <p className="font-inter text-[13px] text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-grotesk text-[14px] font-semibold tracking-[0.04em]" style={{ color: 'var(--text-primary)' }} htmlFor="budget">
                  Budget range <span className="font-normal" style={{ color: 'var(--text-subtle)' }}>(optional)</span>
                </label>
                <select
                  id="budget"
                  value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border font-inter text-[16px] outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow appearance-none cursor-pointer"
                  style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)', color: form.budget ? 'var(--text-primary)' : 'var(--text-subtle)' }}
                >
                  <option value="">Select a range…</option>
                  {BUDGET_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-grotesk text-[14px] font-semibold tracking-[0.04em]" style={{ color: 'var(--text-primary)' }} htmlFor="message">
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What are you building? What's your timeline?"
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border font-inter text-[16px] resize-none outline-none focus:ring-2 focus:ring-blue-500/50 transition-shadow"
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    borderColor:     errors.message ? '#EF4444' : 'var(--input-border)',
                    color:           'var(--text-primary)',
                  }}
                />
                {errors.message && <p className="font-inter text-[13px] text-red-500">{errors.message}</p>}
              </div>

              {apiError && (
                <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 font-inter text-[13px] text-red-400">
                  {apiError}{' '}
                  <a href={`mailto:${siteConfig.email}`} className="underline font-semibold">
                    Open email app
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-grotesk text-[14px] font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {sending ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Sending…
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function ContactIcon({ name }: { name: string }) {
  switch (name) {
    case 'mail':     return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    case 'linkedin': return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
    case 'github':   return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
    default:         return null
  }
}
