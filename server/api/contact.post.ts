import nodemailer from 'nodemailer'

// Receives the contact form and emails it to the site owner over SMTP.

const MAX = { name: 100, email: 200, short: 100, message: 5000, notes: 10 }

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (str(body?.website, 200)) return { ok: true }

  const name = str(body?.name, MAX.name)
  const email = str(body?.email, MAX.email)
  const need = str(body?.need, MAX.short)
  const timeline = str(body?.timeline, MAX.short)
  const message = str(body?.message, MAX.message)
  const notes = Array.isArray(body?.notes)
    ? body.notes.slice(0, MAX.notes).map(n => str(n, MAX.short)).filter(Boolean)
    : []

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Please fill in your name, a valid email and your message.' })
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (limited(ip)) {
    throw createError({ statusCode: 429, statusMessage: 'Too many messages. Please try again in a few minutes.' })
  }

  const cfg = useRuntimeConfig(event)
  if (!cfg.smtpUser || !cfg.smtpPass) {
    console.error('[contact] SMTP is not configured: set NUXT_SMTP_USER and NUXT_SMTP_PASS')
    throw createError({ statusCode: 500, statusMessage: 'Email is not set up on the server.' })
  }

  const port = Number(cfg.smtpPort) || 465
  const transport = nodemailer.createTransport({
    host: cfg.smtpHost,
    port,
    secure: port === 465,
    auth: { user: cfg.smtpUser, pass: cfg.smtpPass },
  })

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['What they need', need || '-'],
    ['Timeline', timeline || '-'],
    ['Notes', notes.length ? notes.join(', ') : '-'],
  ]

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${message}\n`
  const html =
    `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">` +
    rows.map(([k, v]) => `<tr><td style="color:#666"><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('') +
    `</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${esc(message)}</p>`

  try {
    await transport.sendMail({
      from: { name: 'Portfolio contact form', address: cfg.smtpUser },
      to: cfg.contactTo || cfg.smtpUser,
      replyTo: { name, address: email },
      subject: `New enquiry from ${name}${need ? ` - ${need}` : ''}`,
      text,
      html,
    })
  } catch (err) {
    console.error('[contact] sendMail failed:', err)
    throw createError({ statusCode: 502, statusMessage: 'Could not send your message right now.' })
  }

  return { ok: true }
})
