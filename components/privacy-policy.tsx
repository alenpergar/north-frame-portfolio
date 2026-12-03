import { Header } from "@/components/dp/header";
import { SiteFooter } from "@/components/dp/footer";
import type { Dict, Locale } from "@/lib/i18n";
import "@/components/dp/dp.css";
import "@/components/dp/extra.css";

export const PRIVACY_PATH = "/privacy";

export function PrivacyPolicy({ dict, locale }: { dict: Dict; locale: Locale }) {
  const t = dict.privacy;

  return (
    <div className="dp">
      <a className="skip" href="#content">
        {locale === "sl" ? "Preskoči na vsebino" : "Skip to content"}
      </a>
      <Header locale={locale} path={PRIVACY_PATH} />

      <main id="content" className="wrap">
        <div className="page-head legal">
          <h1>{t.title}</h1>
          <p className="soft meta">{t.updated}</p>
          <p className="big" style={{ marginTop: 32, maxWidth: "52ch" }}>
            {t.intro}
          </p>
        </div>
        <div className="legal" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
          {t.sections.map((entry) => (
            <section key={entry.heading}>
              <h2>{entry.heading}</h2>
              {entry.body.map((paragraph) => (
                <p className="soft" key={paragraph.slice(0, 24)}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
