import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/dp/header";
import { SiteFooter } from "@/components/dp/footer";
import { localePath, type Dict, type Locale, type Title } from "@/lib/i18n";
import "@/components/dp/dp.css";
import "@/components/dp/extra.css";

export const ZILAVEC_LIVE_URL = "https://hise-zilavec.vercel.app/";
export const ZILAVEC_PATH = "/work/hise-zilavec";

// Screenshots are given their intrinsic pixel dimensions rather than a fixed
// container, so the browser reserves the exact space and nothing is ever
// cropped. `wide` marks the one image that runs the full content width.
type Shot = { src: string; width: number; height: number; wide?: boolean };

// Positional: index 0 is "two trades", 1 is "four models", 3 is "one path".
// The two entries without a screenshot stay text-only.
const CHALLENGE_IMAGES: (Shot | undefined)[] = [
  { src: "/images/work/zilavec-services.jpg", width: 2048, height: 1194 },
  { src: "/images/work/zilavec-models.jpg", width: 2048, height: 1088, wide: true },
  undefined,
  { src: "/images/work/zilavec-contact.jpg", width: 2048, height: 1224 },
  undefined,
];

const PALETTE_HEX = ["#17140F", "#F3EDE2", "#B89D6B", "#F5F1E7", "#201B14"];

// The real information architecture, read off the live site: one page with
// anchored sections, and four model anchors nested inside the house range.
// It stays in Slovenian in both locales because it reproduces the live site.
const SITEMAP = `Home — enostranska predstavitev
├── Predstavitev              #predstavitev
├── Storitve                  #storitve
│   ├── Krovstvo in kleparstvo
│   └── Montažne hiše Žilavec
├── Montažne hiše             #hise
│   ├── TREND 68,10 m²        #model-01
│   ├── KLASIK 100,10 m²      #model-02
│   ├── TREND 138,5 m²        #model-03
│   └── TREND 206,10 m²       #model-04
├── O nas                     #o-nas
└── Kontakt                   #kontakt
    └── Povpraševanje — obrazec z izbiro storitve ali modela`;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const heading = (t: Title) => [t.lead, t.accent, t.tail].filter(Boolean).join(" ");

/**
 * DRYPOINT's account of the project, in the Dark Plate design. The client's
 * own site is linked, never reproduced: "Visit live website" opens it in a
 * new tab. The screenshots illustrate the decisions described.
 */
export function CaseStudyZilavec({ dict, locale }: { dict: Dict; locale: Locale }) {
  const t = dict.caseStudy;
  const visit = (className: string, label: string) => (
    <a className={className} href={ZILAVEC_LIVE_URL} {...external}>
      {label} <span aria-hidden="true">↗</span>
      <span className="sr"> ({locale === "sl" ? "odpre se v novem zavihku" : "opens in a new tab"})</span>
    </a>
  );

  return (
    <div className="dp">
      <a className="skip" href="#content">
        {locale === "sl" ? "Preskoči na vsebino" : "Skip to content"}
      </a>
      <Header locale={locale} path={ZILAVEC_PATH} />

      <main id="content">
        <div className="wrap page-head">
          <p className="soft meta">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="big lede">{t.intro}</p>
          <div className="actions">
            {visit("btn", t.visit)}
            <Link className="link" href={localePath(locale, "/#digital")}>
              {t.back}
            </Link>
          </div>
          <dl className="facts">
            {Array.from(new Set(t.meta.map((entry) => entry.label))).map((label) => (
              <div key={label}>
                <dt>{label}</dt>
                {t.meta
                  .filter((entry) => entry.label === label)
                  .map((entry) => (
                    <dd key={entry.value}>{entry.value}</dd>
                  ))}
              </div>
            ))}
          </dl>
        </div>

        <div className="wrap" style={{ paddingBottom: "clamp(72px, 9vw, 128px)" }}>
          <div className="frame">
            <Image src="/images/work/zilavec-hero.jpg" alt={t.heroAlt} width={2048} height={1434} priority sizes="(min-width: 1440px) 1280px, 100vw" />
          </div>
        </div>

        <section className="band deep tight">
          <div className="wrap two">
            <h2>{heading(t.overviewTitle)}</h2>
            <div className="prose soft">
              {t.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="band tight">
          <div className="wrap">
            <h2>{heading(t.challengeTitle)}</h2>
            <div className="items">
              {t.challenge.map((entry, i) => {
                const image = CHALLENGE_IMAGES[i];
                return (
                  <div className="item" key={entry.title}>
                    <h3>{entry.title}</h3>
                    <p className="soft">{entry.body}</p>
                    {image ? (
                      <figure>
                        <Image src={image.src} alt={entry.alt ?? ""} width={image.width} height={image.height} sizes="(min-width: 1440px) 1280px, 100vw" />
                      </figure>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="band deep tight">
          <div className="wrap">
            <h2>{heading(t.structureTitle)}</h2>
            <p className="soft section-note">{t.structureDescription}</p>
            <div className="sitemap" tabIndex={0} role="region" aria-label={heading(t.structureTitle)}>
              <pre>{SITEMAP}</pre>
            </div>
          </div>
        </section>

        <section className="band tight">
          <div className="wrap">
            <h2>{heading(t.directionTitle)}</h2>
            <div className="items">
              {t.direction.map((entry) => (
                <div className="item" key={entry.label}>
                  <h3>{entry.label}</h3>
                  <p className="soft">{entry.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band stone">
          <div className="wrap">
            <h2>{heading(t.typeTitle)}</h2>
            {/* The client's typefaces and colours, named rather than set in ours. */}
            <div className="specimens">
              <div>
                <p className="soft meta">{t.displayLabel}</p>
                <p className="specimen">Big Shoulders</p>
                <p className="soft">{t.displayNote}</p>
              </div>
              <div>
                <p className="soft meta">{t.bodyLabel}</p>
                <p className="specimen">Archivo</p>
                <p className="soft">{t.bodyNote}</p>
              </div>
            </div>
            <ul className="swatches">
              {t.palette.map((swatch, i) => (
                <li key={swatch.name}>
                  <i aria-hidden="true" style={{ backgroundColor: PALETTE_HEX[i] }} />
                  <p>{swatch.name}</p>
                  <p>{PALETTE_HEX[i]}</p>
                  <p className="soft">{swatch.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band tight">
          <div className="wrap">
            <h2>{heading(t.responsiveTitle)}</h2>
            <p className="soft section-note">{t.responsiveDescription}</p>
            <div className="with-phone">
              <div className="items">
                {t.responsive.map((entry) => (
                  <div className="item" key={entry.label}>
                    <h3>{entry.label}</h3>
                    <p className="soft">{entry.body}</p>
                  </div>
                ))}
              </div>
              <figure>
                <Image src="/images/work/zilavec-mobile.jpg" alt={t.mobileAlt} width={1125} height={2436} sizes="320px" />
              </figure>
            </div>
          </div>
        </section>

        <section className="band deep tight">
          <div className="wrap">
            <h2>{heading(t.devTitle)}</h2>
            <div className="items">
              {t.stack.map((entry) => (
                <div className="item" key={entry.name}>
                  <h3>{entry.name}</h3>
                  <p className="soft">{entry.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band blue tight">
          <div className="wrap two">
            <h2>{heading(t.resultTitle)}</h2>
            <div className="side">
              <p className="soft">{t.resultBody}</p>
              <p>{visit("btn", t.resultCta)}</p>
              <p className="soft meta">hise-zilavec.vercel.app</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
