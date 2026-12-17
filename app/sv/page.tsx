import type { Metadata } from "next";
import HomeContent from "@/components/studio/HomeContent";
import StudioShell from "@/components/studio/StudioShell";
import { languageAlternates, localizedPaths } from "@/lib/i18n";
import { pageOpenGraph } from "@/lib/seo";

// Re-render hourly so finished markets drop off the list without a redeploy.
export const revalidate = 3600;

const title = "Snugspell Studio – Mikrovirkning & virkade figurer på beställning, Stockholm";
const description =
  "Handgjord mikrovirkning av Iris i Stockholm: virkade anime- och spelfigurer på beställning från 210 kr, små örhängen och amigurumi. Frakt till hela Sverige och Europa.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("home", "sv"),
  openGraph: pageOpenGraph({ title, description, url: "/sv", locale: "sv_SE" }),
};

export default function SwedishHomePage() {
  return (
    <StudioShell lang="sv" switchHref={localizedPaths.home.en}>
      <HomeContent lang="sv" />
    </StudioShell>
  );
}
