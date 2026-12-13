import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'twinstackagency@gmail.com'

interface ContactPayload {
  name?: string
  email?: string
  budget?: string
  message?: string
  _honey?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload

    // Honeypot check: silently accept bot submissions without sending mail
    if (body._honey && body._honey.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    const name    = (body.name ?? '').trim()
    const email   = (body.email ?? '').trim()
    const budget  = (body.budget ?? '').trim() || 'Not specified'
    const message = (body.message ?? '').trim()

    if (!name || name.length > 120) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid name (max 120 characters).' },
        { status: 400 }
      )
    }

    if (!email || !isValidEmail(email) || email.length > 200) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    if (!message || message.length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Please enter a message (max 5000 characters).' },
        { status: 400 }
      )
    }

    const gmailUser = process.env.GMAIL_USER || RECIPIENT_EMAIL
    const gmailPass = process.env.GMAIL_APP_PASSWORD

    // 1. Primary: Direct Gmail SMTP via Nodemailer
    if (gmailPass && !gmailPass.includes('YOUR_GMAIL_APP_PASSWORD')) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      })

      const safeName    = escapeHtml(name)
      const safeEmail   = escapeHtml(email)
      const safeBudget  = escapeHtml(budget)
      const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')

      await transporter.sendMail({
        from:    `"TwinStack Contact Form" <${gmailUser}>`,
        to:      RECIPIENT_EMAIL,
        replyTo: `${name.replace(/[\r\n"]/g, '')} <${email}>`,
        subject: `New Project Query from ${name.replace(/[\r\n]/g, ' ')} — TwinStack`,
        text: [
          `New contact form inquiry from TwinStack:`,
          ``,
          `Name:    ${name}`,
          `Email:   ${email}`,
          `Budget:  ${budget}`,
          ``,
          `Message:`,
          message,
        ].join('\n'),
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
            <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">New Query — TwinStack Agency</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; background: #ffffff; border-radius: 8px; overflow: hidden;">
              <tr>
                <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 110px; font-weight: 600;">Name</td>
                <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Email</td>
                <td style="padding: 10px 14px; border-bottom: 1px solid #e2e8f0; color: #0f172a;"><a href="mailto:${safeEmail}" style="color: #3b82f6;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; color: #64748b; font-weight: 600;">Budget</td>
                <td style="padding: 10px 14px; color: #0f172a;">${safeBudget}</td>
              </tr>
            </table>
            <div style="background: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
              <p style="margin: 0 0 8px; color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
              <p style="margin: 0; color: #0f172a; line-height: 1.6;">${safeMessage}</p>
            </div>
          </div>
        `,
      })

      return NextResponse.json({ success: true, provider: 'gmail-smtp' })
    }

    // 2. Secondary: Web3Forms server-side (if configured)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    if (web3Key && !web3Key.includes('YOUR_WEB3FORMS')) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          budget,
          message,
          subject:    `New Project Query from ${name} — TwinStack`,
          replyto:    email,
        }),
      })
      const data = await res.json()
      if (data.success) {
        return NextResponse.json({ success: true, provider: 'web3forms' })
      }
      return NextResponse.json(
        { success: false, error: data.message || 'Email delivery failed.' },
        { status: 502 }
      )
    }

    // 3. Fallback: signal client to submit via FormSubmit directly to twinstackagency@gmail.com
    return NextResponse.json({
      success:  false,
      fallback: 'formsubmit',
      target:   RECIPIENT_EMAIL,
    })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please email twinstackagency@gmail.com directly.' },
      { status: 500 }
    )
  }
}
