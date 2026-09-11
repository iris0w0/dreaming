import type { Metadata } from "next";
import StudioFooter from "@/components/studio/StudioFooter";
import StudioHeader from "@/components/studio/StudioHeader";

export const metadata: Metadata = {
  title: { default: "Snugspell Studio", template: "%s · Snugspell Studio" },
  description:
    "Original games, thoughtful design, and handmade characters from Snugspell Studio in Stockholm.",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio-shell">
      <StudioHeader />
      {children}
      <StudioFooter />
    </div>
  );
}
