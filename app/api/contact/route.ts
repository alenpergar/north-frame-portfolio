import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const TO_EMAIL = "hello@drypointcreative.com";
const FROM_EMAIL = "DRYPOINT <hello@drypointcreative.com>";

// Stable, locale-independent keys: the form submits these, never the
// translated label, so a submission validates the same way in either language.
// Must stay in step with `contact.projectTypes` in lib/i18n/{sl,en}.ts.
const PROJECT_TYPES = ["concept", "start", "business", "premium", "redesign", "unsure"];

const PROJECT_TYPE_LABELS: Record<string, string> = {
  concept: "Free homepage draft",
  start: "START package (€200)",
  business: "BUSINESS package (€350)",
  premium: "PREMIUM package (€550)",
  redesign: "Redesign of an existing site",
  unsure: "Not sure yet",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_LENGTHS = {
  name: 200,
  email: 320,
  projectType: 50,
  message: 5000,
};

type ContactPayload = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

function validate(body: unknown): { data: ContactPayload } | { error: string } {
  if (typeof body !== "object" || body === null) {
    return { error: "Invalid request body." };
  }

  const { name, email, projectType, message } = body as Record<string, unknown>;

  if (typeof name !== "string" || name.trim().length === 0) {
    return { error: "Name is required." };
  }
  if (name.trim().length > MAX_LENGTHS.name) {
    return { error: "Name is too long." };
  }

  if (typeof email !== "string" || email.trim().length === 0) {
    return { error: "Email is required." };
  }
  const trimmedEmail = email.trim();
  if (trimmedEmail.length > MAX_LENGTHS.email || !EMAIL_RE.test(trimmedEmail)) {
    return { error: "Please enter a valid email address." };
  }

  if (typeof projectType !== "string" || !PROJECT_TYPES.includes(projectType)) {
    return { error: "Please select a valid project type." };
  }

  if (typeof message !== "string" || message.trim().length === 0) {
    return { error: "Message is required." };
  }
  if (message.trim().length > MAX_LENGTHS.message) {
    return { error: "Message is too long." };
  }

  return {
    data: {
      name: name.trim().replace(/\s+/g, " "),
      email: trimmedEmail,
      projectType,
      message: message.trim(),
    },
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const MAX_BODY_BYTES = 40_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// Per server instance: it stops a single sender flooding the inbox, but it is
// not shared between serverless instances and resets on a cold start.
const hits = new Map<string, number[]>();

/** Seconds to wait, or 0 if this sender may send now (and is counted). */
function retryAfter(ip: string, now = Date.now()) {
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return Math.ceil((Math.min(...recent) + RATE_WINDOW_MS - now) / 1000);
  }
  hits.set(ip, [...recent, now]);
  return 0;
}

// Vercel sets x-real-ip itself, so a visitor cannot choose it there.
function clientIp(request: Request) {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

// The form posts to its own origin. Comparing with the Host header keeps this
// true on production, preview deployments and localhost without a list.
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 415 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Email is not configured on the server." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request is too large." }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: people never see this field. Nothing is sent; the reply looks
  // like success so a bot does not learn to leave it empty.
  const trap = (body as { website?: unknown } | null)?.website;
  if (typeof trap === "string" && trap.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const result = validate(body);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const { name, email, projectType, message } = result.data;
  // The form submits a key; the notification shows a readable label.
  const projectTypeLabel = PROJECT_TYPE_LABELS[projectType] ?? projectType;

  // Counted only for messages that would really be sent, so correcting a typo
  // never uses up the allowance.
  const wait = retryAfter(clientIp(request));
  if (wait > 0) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(wait) } }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New inquiry from ${name} — ${projectTypeLabel}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${projectTypeLabel}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6;">
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Project type:</strong> ${escapeHtml(projectTypeLabel)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend send error:", error);
      return NextResponse.json(
        { error: "Failed to send your message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again." },
      { status: 500 }
    );
  }
}
