import Link from "next/link";
import { Instagram, Store } from "lucide-react";
import { studioDetails } from "@/lib/studio";

export default function StudioFooter() {
  return (
    <footer className="studio-footer">
      <div>
        <p className="studio-footer-title">Snugspell Studio</p>
        <p>Micro crochet and small games from Stockholm.</p>
      </div>
      <div className="studio-footer-links">
        <a href={studioDetails.shopUrl} target="_blank" rel="noreferrer">
          <Store size={16} /> Artist Alley shop
        </a>
        <Link href="/#events">Markets</Link>
        <Link href="/portfolio">Iris’s portfolio</Link>
        <Link href="/studio/policies#shipping">Shipping</Link>
        <Link href="/studio/policies#returns">Returns</Link>
        <Link href="/studio/policies#terms">Terms</Link>
        <Link href="/studio/policies#privacy">Privacy</Link>
        <a href={studioDetails.instagram} target="_blank" rel="noreferrer">
          <Instagram size={16} /> Instagram
        </a>
      </div>
      <p className="studio-footer-note">© {new Date().getFullYear()} Snugspell Studio · Stockholm, Sweden</p>
    </footer>
  );
}
