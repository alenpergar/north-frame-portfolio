import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { ZILAVEC_LIVE_URL, ZILAVEC_PATH } from "@/components/case-study-zilavec";
import { localePath, type Locale } from "@/lib/i18n";
import { COPY } from "@/components/dp/copy";
import { Header } from "@/components/dp/header";
import { SiteFooter } from "@/components/dp/footer";
import { ContactForm } from "@/components/dp/contact-form";
import { Motion } from "@/components/dp/motion";
import { PRESS_FLAG_SCRIPT } from "@/components/dp/press-flag";
import "@/components/dp/dp.css";
import "@/components/dp/extra.css";

const EMAIL = "hello@drypointcreative.com";
const SHEETS = { start: 1, business: 5, premium: 10 } as const;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * The homepage in both languages (Dark Plate). Section ids stay as they were,
 * because the case study, privacy page and outside links point at them.
 */
export function Home({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const newTab = <span className="sr"> {t.work.newTab}</span>;

  return (
    <div className="dp">
      <StructuredData />
      <script dangerouslySetInnerHTML={{ __html: PRESS_FLAG_SCRIPT }} />
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <Header locale={locale} path="/" />

      <main id="content">
        <section className="wrap hero two">
          <div className="say">
            <h1>{t.hero.title}</h1>
            <p className="soft">{t.hero.body}</p>
            <p>
              <a className="btn" href="#contact" data-plan="concept">
                {t.hero.cta}
              </a>
            </p>
          </div>
          <figure className="work lead">
            <div className="sheet">
              <div className="plate">
                <div className="screens">
                  <div className="screen">
                    <p className="dim" aria-hidden="true"><span>1440 px</span></p>
                    <Image src="/images/home/hero-zilavec-desktop.jpg" alt={t.hero.alt} width={2880} height={1800} priority sizes="(max-width: 900px) 70vw, 44vw" quality={90} />
                    <p className="of" aria-hidden="true">{t.hero.desktop}</p>
                  </div>
                  <div className="screen">
                    <p className="dim" aria-hidden="true"><span>390 px</span></p>
                    <Image src="/images/home/hero-zilavec-phone.jpg" alt={t.hero.altPhone} width={780} height={1560} priority sizes="(max-width: 900px) 20vw, 12vw" quality={90} />
                    <p className="of" aria-hidden="true">{t.hero.phone}</p>
                  </div>
                </div>
              </div>
              <i className="roller" aria-hidden="true" />
            </div>
            <figcaption>
              <span>
                <em>{t.hero.caption}</em>
              </span>
              <span>Hiše Žilavec</span>
            </figcaption>
          </figure>
        </section>

        <section className="band deep" id="digital">
          <div className="wrap">
            <h2 className="solo">{t.work.title}</h2>
            <article className="client">
              <a className="shot" href={ZILAVEC_LIVE_URL} {...external} tabIndex={-1} aria-hidden="true">
                <Image className="wide" src="/images/work/zilavec-hero.jpg" alt="" width={2048} height={1434} sizes="(min-width: 1440px) 1280px, 100vw" />
                <Image className="phone" src="/images/home/zilavec-phone.jpg" alt="" width={780} height={1400} sizes="100vw" quality={90} />
              </a>
              <div className="two">
                <h3>{t.work.name}</h3>
                <div>
                  <p className="big">{t.work.body}</p>
                  <p className="soft">{t.work.meta}</p>
                  <p className="actions">
                    <Link className="btn" href={localePath(locale, ZILAVEC_PATH)}>
                      {t.work.project}
                    </Link>
                    <a className="link" href={ZILAVEC_LIVE_URL} {...external}>
                      {t.work.visit} <span aria-hidden="true">↗</span>
                      {newTab}
                    </a>
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="band stone">
          <div className="wrap study">
            <figure className="work">
              <div className="sheet">
                <div className="plate">
                  <Image src="/images/home/vivelle-concept.jpg" alt={t.study.alt} width={1600} height={1600} sizes="(max-width: 900px) 100vw, 45vw" />
                </div>
                <i className="roller" aria-hidden="true" />
              </div>
              <figcaption>
                <span>
                  <em>{t.study.name}</em>
                </span>
                <span>{t.study.tag}</span>
              </figcaption>
            </figure>
            <div className="side">
              <h2>{t.study.title}</h2>
              <p className="soft">{t.study.body}</p>
              <a className="link" href="/vivelle-beauty" {...external}>
                {t.study.link}
                {newTab}
              </a>
            </div>
          </div>
        </section>

        <section className="band" id="process">
          <div className="wrap">
            <h2 className="solo">{t.process.title}</h2>
            <div className="process">
              <span className="scribe" aria-hidden="true">
                <i />
              </span>
              <ol className="steps">
                {t.process.steps.map((step, i) => (
                  <li key={step.title}>
                    <span>{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p className="soft">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="band deep" id="services">
          <div className="wrap">
            <h2>{t.services.title}</h2>
            <dl className="serv">
              {t.services.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd className="soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="band stone" id="pricing">
          <div className="wrap">
            <div className="two intro">
              <h2>{t.pricing.title}</h2>
              <div>
                <p className="big">{t.pricing.lead}</p>
                <p className="soft">{t.pricing.body}</p>
              </div>
            </div>
            <div className="plans">
              {t.pricing.plans.map((plan) => (
                <article key={plan.key}>
                  <span className={`sheets s${SHEETS[plan.key]}`} role="img" aria-label={plan.pageLabel}>
                    {Array.from({ length: SHEETS[plan.key] }, (_, i) => (
                      <i key={i} />
                    ))}
                  </span>
                  <h3>
                    {plan.name}
                    {"badge" in plan ? (
                      <>
                        {" "}
                        <span className="popular">{plan.badge}</span>
                      </>
                    ) : null}
                  </h3>
                  <p className="soft meta">{plan.meta}</p>
                  <p className="price">{plan.price}</p>
                  <p className="soft desc">{plan.body}</p>
                  <details>
                    <summary>{t.pricing.included}</summary>
                    {"inherits" in plan ? <p className="soft">{plan.inherits}</p> : null}
                    <ul>
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </details>
                  <a className="link" href="#contact" data-plan={plan.key}>
                    {plan.choose}
                  </a>
                </article>
              ))}
            </div>
            <p className="soft addon">{t.pricing.addon}</p>
          </div>
        </section>

        <section className="band deep" id="faq">
          <div className="wrap qa">
            <h2>{t.faq.title}</h2>
            <div className="faq">
              {t.faq.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p className="soft">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band blue" id="contact">
          <div className="wrap two">
            <div className="side">
              <h2>{t.contact.title}</h2>
              <p className="soft">{t.contact.body}</p>
              <a className="link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
            <ContactForm locale={locale} />
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <Motion />
    </div>
  );
}
