import type { Metadata } from "next";
import CursorTrail from "@/components/studio/CursorTrail";
import StudioFooter from "@/components/studio/StudioFooter";
import StudioHeader from "@/components/studio/StudioHeader";

export const metadata: Metadata = {
  title: { default: "Snugspell Studio", template: "%s · Snugspell Studio" },
  description:
    "Micro crochet, custom crochet characters and small games by Snugspell Studio in Stockholm.",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio-shell">
      <CursorTrail />
      <StudioHeader />
      {children}
      <StudioFooter />
    </div>
  );
}
