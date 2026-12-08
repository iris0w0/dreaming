import Image from "next/image";
import { ArrowUpRight, CalendarDays, Gamepad2, MapPin, PenTool, Scissors } from "lucide-react";
import CommissionGallery, { type GalleryImage } from "@/components/studio/CommissionGallery";
import galleryData from "@/content/studio-gallery.json";
import { formatEventDates, getUpcomingEvents, studioDetails } from "@/lib/studio";

const galleryImages = galleryData as GalleryImage[];

// Re-render hourly so finished markets drop off the list without a redeploy.
export const revalidate = 3600;

const work = [
  {
    icon: Scissors,
    title: "Micro crochet",
    copy: "Keychains, flower earrings and bracelets, hats, small amigurumi, and accessories for people and pets. Most of it is made with tiny hooks and lace thread.",
  },
  {
    icon: Gamepad2,
    title: "Games",
    copy: "Small games of my own. Some of them are in my portfolio.",
  },
  {
    icon: PenTool,
    title: "Game design help",
    copy: "Design documents, systems and feature design for teams that need an extra designer for a while.",
  },
];

export default function StudioPage() {
  const events = getUpcomingEvents();

  return (
    <main>
      <section className="studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker">Snugspell Studio · Stockholm</p>
          <h1>Tiny crochet,<br />made <em>by hand.</em></h1>
          <p className="studio-lede">
            I’m Iris. I crochet small things: accessories, little animals, and characters from anime and games. I also design games.
          </p>
          <div className="studio-actions">
            <a className="studio-button studio-button-primary" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
              Shop on Artist Alley <ArrowUpRight size={18} />
            </a>
            <a className="studio-button studio-button-quiet" href="#events">
              Where to find me
            </a>
          </div>
        </div>
        <div className="studio-hero-avatar">
          <Image
            src="/images/iris-avatar.png"
            alt="Iris’s character crocheting a small bear at her laptop"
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
          <p className="studio-kicker">What I do</p>
          <h2 id="work-title">Crochet, games, and some design work.</h2>
        </div>
        <div className="studio-practice-grid">
          {work.map(({ icon: Icon, title, copy }) => (
            <article key={title}>
              <div className="studio-practice-top"><Icon size={24} /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-commission" aria-labelledby="commission-title">
        <CommissionGallery images={galleryImages} />
        <div>
          <p className="studio-kicker">Shop & commissions</p>
          <h2 id="commission-title">Your character, in crochet.</h2>
          <p>
            Send me pictures of a character you love, from an anime, a game, or your oshi, and I’ll make a small crocheted version. Current prices, open slots and finished pieces are on my Artist Alley page.
          </p>
          <p>I ship from Stockholm to Sweden and the rest of Europe.</p>
          <div className="studio-actions">
            <a className="studio-button studio-button-primary" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
              Go to my Artist Alley page <ArrowUpRight size={18} />
            </a>
            <a className="studio-button studio-button-quiet" href={studioDetails.instagram} target="_blank" rel="noreferrer">
              Ask on Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="studio-events" id="events" aria-labelledby="events-title">
        <div className="studio-section-heading">
          <p className="studio-kicker"><CalendarDays size={15} /> Markets & fairs</p>
          <h2 id="events-title">Where to find me.</h2>
        </div>
        {events.length > 0 ? (
          <ul className="studio-event-list">
            {events.map((event) => (
              <li key={`${event.name}-${event.startDate ?? event.sortDate}`} className={event.tbc ? "studio-event-tbc" : undefined}>
                <p className="studio-event-date">{formatEventDates(event)}{event.time ? ` · ${event.time}` : ""}</p>
                <h3>
                  {event.url ? (
                    <a href={event.url} target="_blank" rel="noreferrer">{event.name} <ArrowUpRight size={18} /></a>
                  ) : event.name}
                  {event.tbc && <span className="studio-event-tbc-label"> (TBC)</span>}
                </h3>
                <p className="studio-event-place"><MapPin size={15} /> {event.place}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="studio-event-empty">No markets booked right now.</p>
        )}
        <p className="studio-event-footnote">
          New dates go up on <a className="studio-inline-link" href={studioDetails.instagram} target="_blank" rel="noreferrer">Instagram</a> first.
        </p>
      </section>
    </main>
  );
}
