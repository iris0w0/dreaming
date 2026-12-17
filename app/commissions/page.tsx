import type { Metadata } from "next";
import CommissionsContent from "@/components/studio/CommissionsContent";
import StudioShell from "@/components/studio/StudioShell";
import { languageAlternates, localizedPaths } from "@/lib/i18n";
import { pageOpenGraph } from "@/lib/seo";

const title = "Custom Crochet Character Commissions from 210 kr | Snugspell Studio";
const description =
  "Order a tiny crocheted version of your favourite anime or game character, oshi, or OC. 2–5 cm tall, from 210 kr, handmade in Stockholm and shipped across Europe.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: languageAlternates("commissions", "en"),
  openGraph: pageOpenGraph({ title, description, url: "/commissions", locale: "en_GB" }),
};

export default function CommissionsPage() {
  return (
    <StudioShell lang="en" switchHref={localizedPaths.commissions.sv}>
      <CommissionsContent lang="en" />
    </StudioShell>
  );
}
