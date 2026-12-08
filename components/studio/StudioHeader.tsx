import Link from "next/link";
import { ArrowUpRight, CalendarDays, FileText, Home, Sparkles, Store } from "lucide-react";
import { studioDetails } from "@/lib/studio";

export default function StudioHeader() {
  return (
    <header className="studio-header">
      <Link className="studio-wordmark" href="/" aria-label="Snugspell Studio home">
        <span className="studio-mark" aria-hidden="true"><Sparkles size={18} /></span>
        <span>Snugspell Studio</span>
      </Link>
      <nav className="studio-nav" aria-label="Studio navigation">
        <Link href="/" aria-label="Studio">
          <Home size={19} aria-hidden="true" />
          <span>Studio</span>
        </Link>
        <a href={studioDetails.shopUrl} target="_blank" rel="noreferrer" aria-label="Shop on Artist Alley">
          <Store size={19} aria-hidden="true" />
          <span>Shop</span>
        </a>
        <Link href="/#events" aria-label="Markets">
          <CalendarDays size={19} aria-hidden="true" />
          <span>Markets</span>
        </Link>
        <Link href="/studio/policies" aria-label="Policies">
          <FileText size={19} aria-hidden="true" />
          <span>Policies</span>
        </Link>
      </nav>
      <Link className="studio-personal-link" href="/portfolio">
        Iris’s portfolio <ArrowUpRight size={15} />
      </Link>
    </header>
  );
}
