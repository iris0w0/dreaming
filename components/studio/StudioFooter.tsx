import Link from "next/link";
import { Instagram, Mail, Store } from "lucide-react";
import { copy, localizedPaths } from "@/lib/i18n";
import { studioDetails, type SiteLang } from "@/lib/studio";

export default function StudioFooter({ lang = "en" }: { lang?: SiteLang }) {
  const t = copy[lang].footer;
  const home = localizedPaths.home[lang];

  return (
    <footer className="studio-footer">
      <div>
        <p className="studio-footer-title">Snugspell Studio</p>
        <p>{t.tagline}</p>
      </div>
      <div className="studio-footer-links">
        <Link href={localizedPaths.commissions[lang]}>{t.commissions}</Link>
        <a href={studioDetails.readyMadeShopUrl} target="_blank" rel="noreferrer">
          <Store size={16} /> {t.readyMade}
        </a>
        <a href={studioDetails.shopUrl} target="_blank" rel="noreferrer">{t.artistAlley}</a>
        <Link href={home === "/" ? "/#events" : `${home}#events`}>{t.markets}</Link>
        <Link href="/portfolio">{t.portfolio}</Link>
        <Link href="/studio/policies#shipping">{t.shipping}</Link>
        <Link href="/studio/policies#returns">{t.returns}</Link>
        <Link href="/studio/policies#terms">{t.terms}</Link>
        <Link href="/studio/policies#privacy">{t.privacy}</Link>
        <a href={`mailto:${studioDetails.email}`}>
          <Mail size={16} /> {t.email}
        </a>
        <a href={studioDetails.instagram} target="_blank" rel="noreferrer">
          <Instagram size={16} /> Instagram
        </a>
      </div>
      <p className="studio-footer-note">© {new Date().getFullYear()} Snugspell Studio · Stockholm, Sweden</p>
    </footer>
  );
}
