import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, FileText, Home, Scissors, Store } from "lucide-react";
import { copy, localizedPaths } from "@/lib/i18n";
import { studioDetails, type SiteLang } from "@/lib/studio";

type Props = {
  lang?: SiteLang;
  /** Where the language switch goes: the same page in the other language. */
  switchHref?: string;
};

export default function StudioHeader({ lang = "en", switchHref }: Props) {
  const t = copy[lang].nav;
  const home = localizedPaths.home[lang];
  const other = lang === "en" ? "sv" : "en";
  // ?lang= lets middleware.ts remember the visitor's choice before showing the page.
  const switchTarget = `${switchHref ?? localizedPaths.home[other]}?lang=${other}`;

  return (
    <header className="studio-header">
      <Link className="studio-wordmark" href={home} aria-label={t.home}>
        <Image src="/images/snugspell-logo.png" alt="Snugspell Studio" width={514} height={169} priority />
      </Link>
      <nav className="studio-nav" aria-label={t.label}>
        <Link href={home}>
          <Home size={19} aria-hidden="true" />
          <span>{t.homeShort}</span>
        </Link>
        <Link href={localizedPaths.commissions[lang]}>
          <Scissors size={19} aria-hidden="true" />
          <span>{t.commissions}</span>
        </Link>
        <a href={studioDetails.readyMadeShopUrl} target="_blank" rel="noreferrer" aria-label={t.shopLabel}>
          <Store size={19} aria-hidden="true" />
          <span>{t.shop}</span>
        </a>
        <Link href={home === "/" ? "/#events" : `${home}#events`}>
          <CalendarDays size={19} aria-hidden="true" />
          <span>{t.markets}</span>
        </Link>
        <Link href="/studio/policies">
          <FileText size={19} aria-hidden="true" />
          <span>{t.policies}</span>
        </Link>
      </nav>
      <div className="studio-header-links">
        <a className="studio-lang-switch" href={switchTarget} hrefLang={other} lang={other} aria-label={t.switchLabel}>
          {t.switchTo}
        </a>
        <Link className="studio-personal-link" href="/portfolio">
          {t.portfolio} <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
}
