import CursorTrail from "@/components/studio/CursorTrail";
import StudioFooter from "@/components/studio/StudioFooter";
import StudioHeader from "@/components/studio/StudioHeader";
import type { SiteLang } from "@/lib/studio";

/** Header, footer and cursor trail around a studio page, in one language. */
export default function StudioShell({
  lang,
  switchHref,
  children,
}: {
  lang: SiteLang;
  switchHref: string;
  children: React.ReactNode;
}) {
  return (
    <div className="studio-shell" lang={lang}>
      <CursorTrail />
      <StudioHeader lang={lang} switchHref={switchHref} />
      {children}
      <StudioFooter lang={lang} />
    </div>
  );
}
