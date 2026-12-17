import type { Metadata } from "next";
import { ogImages } from "@/lib/seo";

const title = "Jingyi (Iris) Zhang – Game Designer & Project Manager Portfolio";
const description =
  "Portfolio of Jingyi (Iris) Zhang, a Stockholm-based game designer and project manager: live game systems, community work, game projects, art, and crochet.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { type: "profile", siteName: "Snugspell Studio", title, description, url: "/portfolio", images: ogImages },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
