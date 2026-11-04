import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

// Best-effort, per-instance rate limit (5 messages / 10 min / IP). On serverless
// hosting each instance has its own memory, so use a shared store (e.g. Upstash
// Redis) if you ever need a strict global limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function clientIp(request) {
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ||
    'unknown'
  );
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return request.headers.get('sec-fetch-site') === 'same-origin';
  try {
    return new URL(origin).host === request.headers.get('host');
  } catch {
    return false;
  }
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Collapse control characters so nothing can break out of an email header.
const oneLine = (s) => s.replace(/[\r\n\t\u0000-\u001f\u007f]+/g, ' ').trim();

function validate(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request.' };
  const fields = {};
  for (const key of Object.keys(LIMITS)) {
    const value = body[key];
    if (typeof value !== 'string' || !value.trim()) return { error: `Please fill in the ${key} field.` };
    if (value.length > LIMITS[key]) return { error: `The ${key} field is too long.` };
    fields[key] = key === 'message' ? value.trim() : oneLine(value);
  }
  if (!EMAIL_RE.test(fields.email)) return { error: 'Please enter a valid email address.' };
  return { fields };
}

export async function POST(request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ message: 'Forbidden.' }, { status: 403 });
  }

  if (rateLimited(clientIp(request))) {
    return NextResponse.json(
      { message: 'Too many messages. Please try again later or email me directly.' },
      { status: 429 }
    );
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ message: 'Message is too large.' }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real users never see or fill this field. Pretend success for bots.
  if (typeof body?.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  }

  const { fields, error } = validate(body);
  if (error) return NextResponse.json({ message: error }, { status: 400 });

  const { EMAIL_USER, EMAIL_PASS, CONTACT_TO } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error('Contact form: EMAIL_USER / EMAIL_PASS are not configured.');
    return NextResponse.json({ message: 'Email service is not configured.' }, { status: 503 });
  }

  const { name, email, subject, message } = fields;

  try {
    const { default: nodemailer } = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true, // TLS certificates are verified (never disable rejectUnauthorized)
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: CONTACT_TO || 'achrafboudabous@gmail.com',
      replyTo: { name, address: email },
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (err) {
    // Log details server-side only; never return internal error messages to clients.
    console.error('Error sending email:', err);
    return NextResponse.json({ message: 'Failed to send email.' }, { status: 500 });
  }
}
