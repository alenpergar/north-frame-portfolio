import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { Header } from "@/components/dp/header";
import { SiteFooter } from "@/components/dp/footer";
import "@/components/dp/dp.css";
import "@/components/dp/extra.css";

const COPY = {
  sl: {
    skip: "Preskoči na vsebino",
    title: "Te strani ni.",
    body: "Povezava je morda zastarela ali pa je v naslovu napaka. (Napaka 404)",
    home: "Na začetno stran",
    work: "Izbrano delo",
  },
  en: {
    skip: "Skip to content",
    title: "This page doesn\u2019t exist.",
    body: "The link may be out of date, or there is a typo in the address. (Error 404)",
    home: "Go to the homepage",
    work: "Selected work",
  },
} as const;

/** The 404 page. middleware.ts serves it, in the language of the address. */
export function NotFound({ locale }: { locale: Locale }) {
  const t = COPY[locale];

  return (
    <div className="dp">
      <a className="skip" href="#content">
        {t.skip}
      </a>
      {/* path "/404": section links lead to the homepage, and the language
          switch lands on this page in the other language. */}
      <Header locale={locale} path="/404" />
      <main id="content" className="wrap lost">
        <h1>{t.title}</h1>
        <p className="soft">{t.body}</p>
        <p className="actions">
          <Link className="btn" href={localePath(locale, "/")}>
            {t.home}
          </Link>
          <a className="link" href={localePath(locale, "/#digital")}>
            {t.work}
          </a>
        </p>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
