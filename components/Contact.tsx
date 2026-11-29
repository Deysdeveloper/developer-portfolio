'use client'

import { useState, useRef, useEffect } from 'react'
import { siteConfig } from '@/lib/data'

type FormData = {
  name:    string
  email:   string
  budget:  string
  message: string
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
  const [form, setForm]       = useState<FormData>({ name: '', email: '', budget: '', message: '' })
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
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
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
      // ── Web3Forms integration ──────────────────────────────────
      // 1. Get a free key at https://web3forms.com/
      // 2. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key to .env.local
      const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

      if (!key || key.includes('YOUR_WEB3FORMS')) {
        // Dev/demo mode: simulate success without a real key
        await new Promise((r) => setTimeout(r, 800))
        setSuccess(true)
        setForm({ name: '', email: '', budget: '', message: '' })
        setSending(false)
        return
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          name:       form.name,
          email:      form.email,
          budget:     form.budget,
          message:    form.message,
          subject:    `New enquiry from ${form.name} — TwinStack`,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setForm({ name: '', email: '', budget: '', message: '' })
      } else {
        setApiError('Something went wrong. Please try emailing us directly.')
      }
    } catch {
      setApiError('Network error. Please try again.')
    } finally {
      setSending(false)
    }
  }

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
              <span>Get in Touch</span>
            </div>
            <h2 className="font-grotesk text-[40px] font-bold tracking-[-0.025em] leading-[48px]" style={{ color: 'var(--text-primary)' }}>
              Let&apos;s build something great
            </h2>
            <p className="font-inter text-[18px] leading-[28px]" style={{ color: 'var(--text-muted)' }}>
              Tell us about your project. We&apos;ll get back to you within one business day with a no-obligation scoping call.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { icon: 'mail', label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { icon: 'phone', label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
              { icon: 'location', label: 'Location', value: siteConfig.location, href: '#' },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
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
                We&apos;ll be in touch within one business day.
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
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

                {/* Email */}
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

              {/* Budget select */}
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

              {/* Message */}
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

              {apiError && <p className="font-inter text-[13px] text-red-500">{apiError}</p>}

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
    case 'phone':    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    case 'location': return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    default: return null
  }
}
