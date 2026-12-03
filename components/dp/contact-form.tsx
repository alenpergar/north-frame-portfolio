"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { getDict, localePath, type Locale } from "@/lib/i18n";
import { COPY } from "@/components/dp/copy";

const EMAIL = "hello@drypointcreative.com";

const TEXT = {
  sl: { concept: "Brezplačen osnutek naslovne strani", optional: "Vsa polja so obvezna.", privacy: "Kako ravnamo z vašimi podatki:", fallback: "Lahko nam pišete tudi na", again: "Novo sporočilo", noscript: "Obrazec potrebuje JavaScript. Pišite nam na" },
  en: { concept: "Free homepage draft", optional: "All fields are required.", privacy: "How we handle your details:", fallback: "You can also email us at", again: "Send another message", noscript: "The form needs JavaScript. Email us at" },
} as const;

type Status = "idle" | "sending" | "sent";

/**
 * Posts to /api/contact. Success is shown only when the endpoint confirms the
 * email was handed to the provider; every failure says so and offers the
 * address instead. Typed text is kept on failure.
 */
export function ContactForm({ locale }: { locale: Locale }) {
  const copy = COPY[locale].contact;
  const t = getDict(locale).contact;
  const x = TEXT[locale];
  // The free draft is what the page offers, so it is the default; the package
  // keys match the allowlist in app/api/contact/route.ts.
  const types = [
    { value: "concept", label: x.concept },
    ...t.projectTypes,
  ];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<"invalid" | "generic" | "network" | null>(null);
  const [bad, setBad] = useState<string[]>([]);
  const select = useRef<HTMLSelectElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // "Choose Business" and friends carry data-plan; the link still scrolls here.
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const plan = (e.target as Element).closest?.("[data-plan]")?.getAttribute("data-plan");
      if (plan && select.current) select.current.value = plan;
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const invalid = ["name", "email", "message"].filter((name) => {
      const el = form.elements.namedItem(name) as HTMLInputElement;
      return !value(name) || !el.checkValidity() || (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value(name)));
    });
    setBad(invalid);
    if (invalid.length) {
      setError("invalid");
      (form.elements.namedItem(invalid[0]!) as HTMLElement).focus();
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(20000),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) return setStatus("sent");
      setError(res.status === 400 ? "invalid" : "generic");
    } catch {
      setError("network");
    }
    setStatus("idle");
  }

  const field = (name: string) => ({
    id: `contact-${name}`,
    name,
    required: true,
    "aria-invalid": bad.includes(name) || undefined,
    "aria-describedby": bad.includes(name) ? "contact-error" : undefined,
    onInput: () => setBad((list) => list.filter((n) => n !== name)),
  });

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <h3 ref={done} tabIndex={-1}>
          {t.successTitle}
        </h3>
        <p className="soft">{t.successBody}</p>
        <button type="button" className="link" onClick={() => setStatus("idle")}>
          {x.again}
        </button>
      </div>
    );
  }

  return (
    <div>
      <noscript>
        <style>{`.dp form[data-contact]{display:none}`}</style>
        <p className="noscript-only">
          {x.noscript} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </noscript>
      {/* method="post": a click before hydration must never put what was
          typed into the address bar. */}
      <form data-contact method="post" action="/api/contact" onSubmit={submit} noValidate aria-busy={status === "sending"}>
        <div className="pair">
          <div>
            <label htmlFor="contact-name">{copy.name}</label>
            <input {...field("name")} autoComplete="name" maxLength={200} />
          </div>
          <div>
            <label htmlFor="contact-email">{copy.email}</label>
            <input {...field("email")} type="email" autoComplete="email" maxLength={320} />
          </div>
        </div>
        <label htmlFor="contact-type">{t.projectType}</label>
        <select id="contact-type" name="projectType" ref={select} defaultValue="concept">
          {types.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <label htmlFor="contact-message">{copy.message}</label>
        <textarea {...field("message")} rows={4} maxLength={5000} />
        {/* Honeypot: hidden from people and assistive technology. */}
        <div className="trap" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? t.sending : copy.send}
        </button>
        {error ? (
          <p id="contact-error" className="form-error" role="alert">
            {error === "invalid" ? t.invalid : error === "network" ? t.networkError : t.genericError}
            {error !== "invalid" ? (
              <>
                {" "}
                {x.fallback} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </>
            ) : null}
          </p>
        ) : null}
        <p className="form-note">
          {x.optional} {x.privacy} <Link href={localePath(locale, "/privacy")}>{getDict(locale).footer.privacy}</Link>.
        </p>
      </form>
    </div>
  );
}
