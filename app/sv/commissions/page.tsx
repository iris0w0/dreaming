import type { Metadata } from "next";
import CommissionsContent from "@/components/studio/CommissionsContent";
import StudioShell from "@/components/studio/StudioShell";
import { languageAlternates, localizedPaths } from "@/lib/i18n";
import { pageOpenGraph } from "@/lib/seo";

const title = "Beställ en virkad figur från 210 kr | Snugspell Studio";
const description =
  "Få din favoritfigur från anime eller spel, din oshi eller din OC som en pytteliten virkad figur. 2–5 cm hög, från 210 kr, handgjord i Stockholm och skickad i hela Europa.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("commissions", "sv"),
  openGraph: pageOpenGraph({ title, description, url: "/sv/commissions", locale: "sv_SE" }),
};

export default function SwedishCommissionsPage() {
  return (
    <StudioShell lang="sv" switchHref={localizedPaths.commissions.en}>
      <CommissionsContent lang="sv" />
    </StudioShell>
  );
}
