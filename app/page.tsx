import type { Metadata } from "next";
import HomeContent from "@/components/studio/HomeContent";
import StudioShell from "@/components/studio/StudioShell";
import { languageAlternates, localizedPaths } from "@/lib/i18n";
import { pageOpenGraph } from "@/lib/seo";

// Re-render hourly so finished markets drop off the list without a redeploy.
export const revalidate = 3600;

const title = "Snugspell Studio – Micro Crochet & Custom Crochet Characters, Stockholm";
const description =
  "Handmade micro crochet by Iris in Stockholm: custom crochet anime and game characters from 210 kr, tiny earrings and amigurumi. Shipping across Sweden and Europe.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("home", "en"),
  openGraph: pageOpenGraph({ title, description, url: "/", locale: "en_GB" }),
};

export default function HomePage() {
  return (
    <StudioShell lang="en" switchHref={localizedPaths.home.sv}>
      <HomeContent lang="en" />
    </StudioShell>
  );
}
