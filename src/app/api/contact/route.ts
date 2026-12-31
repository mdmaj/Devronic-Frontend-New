import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Contact endpoint — preserves the existing business contract
 * (Audit §5.3/§5.6): same EMAIL_* env vars, same fields, Gmail/Nodemailer.
 * Hardened vs the old function: server-side validation, HTML escaping,
 * same-origin check, honeypot. Returns a generic success/error UX shape.
 */

const SERVICE_LABELS: Record<string, string> = {
  websites: "Web Development",
  "mobile-apps": "Mobile App Development",
  "ai-ml": "AI & ML Solutions",
  "graphic-design": "Graphic Designing",
  "ui-ux": "UI/UX Designing",
  "digital-marketing-seo": "Digital Marketing and SEO",
  other: "Other",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
}

export async function POST(request: Request) {
  // Same-origin guard (replaces the old wildcard CORS).
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ ok: false }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: silently accept-and-drop bot submissions.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const firstName = str("firstName");
  const lastName = str("lastName");
  const email = str("email");
  const phone = normalizePhone(str("phone"));
  const serviceKey = str("service");
  const message = str("message");

  const valid =
    firstName.length > 0 &&
    lastName.length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    phone.length === 10 &&
    serviceKey in SERVICE_LABELS &&
    message.length >= 10;
  if (!valid) return NextResponse.json({ ok: false }, { status: 400 });

  const { EMAIL_USER, EMAIL_PASS, EMAIL_TO } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    // Mail backend not configured in this environment (see .env.example).
    return NextResponse.json({ ok: false, error: "mail_not_configured" }, { status: 503 });
  }

  const name = `${escapeHtml(firstName)} ${escapeHtml(lastName)}`;
  const text = [
    `Name: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Service: ${SERVICE_LABELS[serviceKey]}`,
    "",
    message,
  ].join("\n");

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
    await transport.sendMail({
      from: EMAIL_USER,
      to: EMAIL_TO || EMAIL_USER,
      replyTo: email,
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      text,
      html: `<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
<p><strong>Service:</strong> ${escapeHtml(SERVICE_LABELS[serviceKey])}</p>
<p>${escapeHtml(message).replaceAll("\n", "<br/>")}</p>`,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
