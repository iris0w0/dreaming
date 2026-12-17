import Link from "next/link";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import CommissionGallery, { type GalleryImage } from "@/components/studio/CommissionGallery";
import JsonLd from "@/components/studio/JsonLd";
import galleryData from "@/content/studio-gallery.json";
import { copy } from "@/lib/i18n";
import { commissionServiceData } from "@/lib/structured-data";
import { commission, studioDetails, type SiteLang } from "@/lib/studio";

const galleryImages = galleryData as GalleryImage[];

export default function CommissionsContent({ lang }: { lang: SiteLang }) {
  const t = copy[lang].commissions;
  const prices = [commission.simplePriceSek, commission.detailedPriceSek];

  return (
    <main className="studio-inner-page studio-commissions-page">
      <JsonLd data={commissionServiceData(lang)} />

      <header className="studio-legal-hero">
        <p className="studio-kicker">{t.kicker}</p>
        <h1>{t.title}</h1>
        <p className="studio-commissions-lede">{t.lede}</p>
        <div className="studio-actions studio-actions-center">
          <a className="studio-button studio-button-primary" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
            {t.ctaOrder} <ArrowUpRight size={18} />
          </a>
        </div>
      </header>

      <section className="studio-commissions-grid" aria-labelledby="prices-title">
        <div className="studio-rate-card">
          <h2 id="prices-title">{t.pricesTitle}</h2>
          <ul className="studio-tier-list">
            {t.tiers.map((tier, index) => (
              <li key={tier.name}>
                <div>
                  <h3>{tier.name}</h3>
                  <p>{tier.detail}</p>
                </div>
                <p className="studio-tier-price">{t.around(prices[index])}</p>
              </li>
            ))}
          </ul>
          <p className="studio-small-print">{t.priceNote}</p>
        </div>

        <div className="studio-rate-card">
          <h2>{t.detailsTitle}</h2>
          <dl className="studio-product-specs">
            {t.details(commission.sizeCm).map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <Link className="studio-inline-link" href="/studio/policies#returns">{t.policiesLink}</Link>
        </div>
      </section>

      <section className="studio-steps" aria-labelledby="steps-title">
        <h2 id="steps-title">{t.stepsTitle}</h2>
        <ol>
          {t.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="studio-commissions-gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title">{t.galleryTitle}</h2>
        <CommissionGallery images={galleryImages} />
      </section>

      <section className="studio-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">{t.faqTitle}</h2>
        {t.faq(commission.sizeCm).map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="studio-commissions-cta" aria-labelledby="cta-title">
        <h2 id="cta-title">{t.ctaTitle}</h2>
        <div className="studio-actions studio-actions-center">
          <a className="studio-button studio-button-primary" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
            {t.ctaOrder} <ArrowUpRight size={18} />
          </a>
          <a className="studio-button studio-button-quiet" href={studioDetails.instagram} target="_blank" rel="noreferrer">
            <Instagram size={18} /> {t.ctaInstagram}
          </a>
          <a className="studio-button studio-button-quiet" href={`mailto:${studioDetails.email}`}>
            <Mail size={18} /> {t.ctaEmail}
          </a>
        </div>
      </section>
    </main>
  );
}
