import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "The Dreamland of Iris" },
  description:
    "The portfolio of Jingyi (Iris) Zhang: game designer, project manager, community builder, and artist.",
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
