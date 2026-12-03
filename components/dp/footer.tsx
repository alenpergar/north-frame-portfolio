import Link from "next/link";
import { getDict, localePath, type Locale } from "@/lib/i18n";
import { COPY } from "@/components/dp/copy";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  return (
    <footer>
      <div className="wrap">
        <Link className="logo" href={localePath(locale, "/")} aria-label={locale === "sl" ? "Drypoint, domov" : "Drypoint, home"}>
          <i />
        </Link>
        <p>{COPY[locale].footer}</p>
        <div className="foot-links">
          <Link href={localePath(locale, "/privacy")}>{dict.footer.privacy}</Link>
          <a href="https://www.instagram.com/drypointcreative/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://www.linkedin.com/in/alenpergar" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        <p>© 2026 Drypoint</p>
      </div>
    </footer>
  );
}
