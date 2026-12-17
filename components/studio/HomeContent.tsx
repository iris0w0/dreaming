import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Gamepad2, MapPin, PenTool, Scissors } from "lucide-react";
import CommissionGallery, { type GalleryImage } from "@/components/studio/CommissionGallery";
import JsonLd from "@/components/studio/JsonLd";
import galleryData from "@/content/studio-gallery.json";
import { copy, localizedPaths } from "@/lib/i18n";
import { organizationData } from "@/lib/structured-data";
import { commission, formatEventDates, getUpcomingEvents, studioDetails, type SiteLang } from "@/lib/studio";

const galleryImages = galleryData as GalleryImage[];

export default function HomeContent({ lang }: { lang: SiteLang }) {
  const t = copy[lang].home;
  const events = getUpcomingEvents();

  const work = [
    { icon: Scissors, ...t.work.crochet, href: studioDetails.readyMadeShopUrl },
    { icon: Gamepad2, ...t.work.games, href: studioDetails.steamUrl },
    { icon: PenTool, ...t.work.design, href: `mailto:${studioDetails.email}` },
  ];

  return (
    <main>
      {lang === "en" && <JsonLd data={organizationData()} />}

      <section className="studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker">{t.kicker}</p>
          <h1>{t.titleStart}<br />{t.titleMiddle}<em>{t.titleEmphasis}</em></h1>
          <p className="studio-lede">{t.lede}</p>
          <p className="studio-price-note">{t.priceNote(commission.simplePriceSek, commission.sizeCm)}</p>
          <div className="studio-actions">
            <Link className="studio-button studio-button-primary" href={localizedPaths.commissions[lang]}>
              {t.orderCta}
            </Link>
            <a className="studio-button studio-button-quiet" href={studioDetails.readyMadeShopUrl} target="_blank" rel="noreferrer">
              {t.readyMadeCta} <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="studio-hero-avatar">
          <Image
            src="/images/iris-avatar.png"
            alt={lang === "sv" ? "Iris figur som virkar en liten björn vid sin laptop" : "Iris’s character crocheting a small bear at her laptop"}
            width={894}
            height={863}
            priority
            sizes="(max-width: 860px) 340px, 560px"
          />
          <div className="studio-orbit-note studio-avatar-tag"><MapPin size={14} /> Stockholm</div>
        </div>
      </section>

      <section className="studio-manifesto" aria-labelledby="work-title">
        <div className="studio-section-heading">
          <p className="studio-kicker">{t.workKicker}</p>
          <h2 id="work-title">{t.workTitle}</h2>
        </div>
        <div className="studio-practice-grid">
          {work.map(({ icon: Icon, title, copy: text, link, href }) => (
            <article key={title}>
              <div className="studio-practice-top"><Icon size={24} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a
                className="studio-practice-link"
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {link} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-commission" aria-labelledby="commission-title">
        <CommissionGallery images={galleryImages} />
        <div>
          <p className="studio-kicker">{t.commissionKicker}</p>
          <h2 id="commission-title">{t.commissionTitle}</h2>
          <p>{t.commissionCopy(commission.sizeCm)}</p>
          <dl className="studio-price-list">
            <div>
              <dt>{t.simple}</dt>
              <dd>{t.around(commission.simplePriceSek)}</dd>
            </div>
            <div>
              <dt>{t.detailed}</dt>
              <dd>{t.around(commission.detailedPriceSek)}</dd>
            </div>
          </dl>
          <p>{t.commissionOrder}</p>
          <div className="studio-actions">
            <Link className="studio-button studio-button-primary" href={localizedPaths.commissions[lang]}>
              {t.howItWorks}
            </Link>
            <a className="studio-button studio-button-quiet" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
              {t.orderOnArtistAlley} <ArrowUpRight size={18} />
            </a>
          </div>
          <p className="studio-small-print">
            {t.questions}{" "}
            <a className="studio-inline-link" href={studioDetails.instagram} target="_blank" rel="noreferrer">{t.askInstagram}</a>
          </p>
        </div>
      </section>

      <section className="studio-events" id="events" aria-labelledby="events-title">
        <div className="studio-section-heading">
          <p className="studio-kicker"><CalendarDays size={15} /> {t.eventsKicker}</p>
          <h2 id="events-title">{t.eventsTitle}</h2>
        </div>
        {events.length > 0 ? (
          <ul className="studio-event-list">
            {events.map((event) => (
              <li key={`${event.name}-${event.startDate ?? event.sortDate}`} className={event.tbc ? "studio-event-tbc" : undefined}>
                <p className="studio-event-date">{formatEventDates(event, lang)}{event.time ? ` · ${event.time}` : ""}</p>
                <h3>
                  {event.url ? (
                    <a href={event.url} target="_blank" rel="noreferrer">{event.name} <ArrowUpRight size={18} /></a>
                  ) : event.name}
                  {event.tbc && <span className="studio-event-tbc-label"> {t.tbc}</span>}
                </h3>
                <p className="studio-event-place"><MapPin size={15} /> {event.place}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="studio-event-empty">{t.noEvents}</p>
        )}
        <p className="studio-event-footnote">
          {t.eventsFootnoteStart}<a className="studio-inline-link" href={studioDetails.instagram} target="_blank" rel="noreferrer">Instagram</a>{t.eventsFootnoteEnd}
        </p>
      </section>
    </main>
  );
}
