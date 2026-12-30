// Файл: app/components/ToursPage.js
// Общата структура на /tours (EN) и /bg/tours (BG). Текстовете са в toursContent.js.
// Следва структурата и класовете на страниците в app/products/.

import Image from "next/image";
import Link from "next/link";
import ContactModal from "./ContactModal";
import ScrollReveal from "./ScrollReveal";
import { TOURS_CONTENT, toursJsonLd } from "./toursContent";

export default function ToursPage({ lang = "en" }) {
  const c = TOURS_CONTENT[lang];
  const jsonLd = JSON.stringify(toursJsonLd(lang)).replace(/</g, "\\u003c");
  const pad = (i) => String(i + 1).padStart(2, "0");

  return (
    <main className="product-page" lang={lang === "bg" ? "bg" : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="wrap">
        <div className="product-topbar">
          <Link href={lang === "bg" ? "/bg" : "/"} className="back-link">
            ← HRUM STUDIO
          </Link>

          <nav className="lang-switch" aria-label={lang === "bg" ? "Език" : "Language"}>
            {lang === "en" ? (
              <span aria-current="page">EN</span>
            ) : (
              <a href="/tours" hrefLang="en" lang="en">
                EN
              </a>
            )}
            <span className="lang-switch-sep" aria-hidden="true">
              |
            </span>
            {lang === "bg" ? (
              <span aria-current="page">BG</span>
            ) : (
              <a href="/bg/tours" hrefLang="bg" lang="bg">
                BG
              </a>
            )}
          </nav>
        </div>

        <header className="product-hero">
          <span className="case-index">{c.index}</span>
          <h1>{c.h1}</h1>
          <p className="product-lede">{c.lead}</p>
        </header>

        <section className="product-section">
          <div className="product-section-label">
            <span className="mono">{c.labels.get}</span>
          </div>

          <div className="product-features">
            {c.get.map((text, i) => (
              <div
                key={i}
                className={
                  i === c.get.length - 1 && c.get.length % 2 === 1
                    ? "product-feature product-feature-wide"
                    : "product-feature"
                }
              >
                <span className="feature-number">{pad(i)}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label">
            <span className="mono">{c.labels.demo}</span>
          </div>

          <div className="tour-demo">
            <h2>{c.demo.title}</h2>
            <p>{c.demo.text}</p>

            <a href="/demo/tihiya-vrah" className="tour-demo-visual">
              <Image
                src="/tihiya-vrah-hero.jpg"
                alt={c.demo.alt}
                width={1600}
                height={835}
                sizes="(max-width: 950px) 100vw, 900px"
              />
            </a>

            <a href="/demo/tihiya-vrah" className="btn btn-primary">
              {c.demo.button}
            </a>
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label">
            <span className="mono">{c.labels.how}</span>
          </div>

          <div className="product-features">
            {c.how.map(([title, text], i) => (
              <div key={i} className="product-feature">
                <span className="feature-number">{pad(i)}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label">
            <span className="mono">{c.labels.faq}</span>
          </div>

          <div className="faq-list">
            {c.faq.map(([q, a], i) => (
              <div key={i} className="faq-item">
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="product-cta">
          <span className="mono">{c.index}</span>

          <h2>{c.cta.title}</h2>

          <div className="product-cta-actions">
            <a
              href={lang === "bg" ? "/bg/tours/calculator" : "/tours/calculator"}
              className="btn btn-secondary"
            >
              {lang === "bg" ? "Изчислете цената" : "Calculate the price"}
            </a>
            <ContactModal
              label={c.cta.button}
              className="btn btn-primary"
              source="tours"
              title={c.cta.modalTitle}
              lang={lang}
            />
          </div>
        </section>
      </div>

      <ScrollReveal />
    </main>
  );
}
