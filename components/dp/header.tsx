"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { getDict, localePath, otherLocale, type Locale } from "@/lib/i18n";
import { COPY } from "@/components/dp/copy";

/**
 * The header, shared by every public page. Section anchors are the same in
 * both languages (#digital, #process, #pricing, #contact); `path` is the
 * current page, so the language switch lands on its translation.
 */
export function Header({ locale, path }: { locale: Locale; path: string }) {
  const t = COPY[locale].nav;
  const dict = getDict(locale);
  const other = otherLocale(locale);
  const home = path === "/";
  const to = (id: string) => (home ? `#${id}` : localePath(locale, `/#${id}`));
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 601px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = [
    { href: to("digital"), label: t.work },
    { href: to("process"), label: t.process },
    { href: to("pricing"), label: t.pricing },
  ];
  const language = {
    href: localePath(other, path),
    hrefLang: other,
    lang: other,
    "aria-label": other === "en" ? "English" : "Slovenščina",
  };

  return (
    <>
      <header className="wrap">
        <Link className="logo" href={localePath(locale, "/")} aria-label={locale === "sl" ? "Drypoint, domov" : "Drypoint, home"}>
          <i />
        </Link>
        <div className="head-end">
          <nav aria-label={locale === "sl" ? "Glavna navigacija" : "Main navigation"}>
            {links.map((l) => (
              <a key={l.href} className="links" href={l.href}>
                {l.label}
              </a>
            ))}
            <a className="cta head-cta" href={to("contact")}>
              {t.cta}
            </a>
          </nav>
          <a className="lang" {...language}>
            {other.toUpperCase()}
          </a>
          <button
            ref={button}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden /> : <List size={24} aria-hidden />}
          </button>
        </div>
      </header>
      <div id="mobile-menu" className="menu" hidden={!open}>
        <nav className="wrap" aria-label={locale === "sl" ? "Mobilna navigacija" : "Mobile navigation"}>
          {[...links, { href: to("faq"), label: COPY[locale].faq.title }, { href: to("contact"), label: t.cta }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a {...language}>{other === "en" ? "English" : "Slovenščina"}</a>
        </nav>
      </div>
    </>
  );
}
