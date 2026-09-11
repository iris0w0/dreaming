import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gamepad2, Heart, MapPin, PackageCheck, PenTool, Sparkles } from "lucide-react";
import ProductCard from "@/components/studio/ProductCard";
import { publicStudioProducts, studioDetails } from "@/lib/studio";

const practices = [
  {
    icon: Heart,
    number: "01",
    title: "Handmade characters",
    copy: "Crochet miniatures and soft story objects, made slowly in small quantities rather than mass-produced.",
  },
  {
    icon: Gamepad2,
    number: "02",
    title: "Original games",
    copy: "Playful systems and intimate worlds designed around emotion, conversation, and curious constraints.",
  },
  {
    icon: PenTool,
    number: "03",
    title: "Game design support",
    copy: "Clear documentation, systems thinking, feature design, and practical creative collaboration for teams.",
  },
];

export default function StudioPage() {
  return (
    <main>
      <section className="studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker"><Sparkles size={15} /> Independent creative studio · Stockholm</p>
          <h1>Small worlds,<br />made to feel <em>close.</em></h1>
          <p className="studio-lede">
            Snugspell Studio brings together original games, thoughtful design work, and handmade characters inspired by nature, play, and storytelling.
          </p>
          <div className="studio-actions">
            <Link className="studio-button studio-button-primary" href="/studio/shop">
              Preview the shop <ArrowRight size={18} />
            </Link>
            <a className="studio-button studio-button-quiet" href={studioDetails.instagram} target="_blank" rel="noreferrer">
              Follow the studio
            </a>
          </div>
        </div>
        <div className="studio-hero-visual">
          <div className="studio-orbit-note studio-orbit-note-top">Made by hand</div>
          <Image
            src="/images/art_works/art_7.png"
            alt="A collection of small handmade crochet characters in a soft green landscape"
            fill
            priority
            sizes="(max-width: 900px) 92vw, 46vw"
          />
          <div className="studio-orbit-note studio-orbit-note-bottom"><MapPin size={14} /> Stockholm, SE</div>
        </div>
      </section>

      <section className="studio-manifesto" aria-labelledby="practice-title">
        <div className="studio-section-heading">
          <p className="studio-kicker">One studio, three ways of making</p>
          <h2 id="practice-title">A practice built around play and care.</h2>
        </div>
        <div className="studio-practice-grid">
          {practices.map(({ icon: Icon, number, title, copy }) => (
            <article key={title}>
              <div className="studio-practice-top"><span>{number}</span><Icon size={24} /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-collection" aria-labelledby="collection-title">
        <div className="studio-section-heading studio-section-heading-row">
          <div>
            <p className="studio-kicker">First collection preview</p>
            <h2 id="collection-title">Meet the tiny spellkeepers.</h2>
          </div>
          <Link href="/studio/shop">Shop information <ArrowRight size={17} /></Link>
        </div>
        <div className="studio-product-grid">
          {publicStudioProducts.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      </section>

      <section className="studio-shipping-callout">
        <div className="studio-shipping-icon"><PackageCheck size={34} /></div>
        <div>
          <p className="studio-kicker">From Stockholm to your doorstep</p>
          <h2>Europe-wide shipping, packed with care.</h2>
          <p>Enter the delivery address at checkout to see the available destination and exact delivery price before payment. Tracking will be offered whenever the selected service supports it.</p>
        </div>
        <Link className="studio-button studio-button-light" href="/studio/policies#shipping">Read shipping details</Link>
      </section>
    </main>
  );
}
