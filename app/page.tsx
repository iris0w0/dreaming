import type { Metadata } from "next";
import CursorTrail from "@/components/studio/CursorTrail";
import StudioFooter from "@/components/studio/StudioFooter";
import StudioHeader from "@/components/studio/StudioHeader";
import StudioPage from "./studio/page";

// Re-render hourly so finished markets drop off the list without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Snugspell Studio",
  description:
    "Micro crochet, custom crochet characters and small games by Snugspell Studio in Stockholm.",
};

export default function HomePage() {
  return (
    <div className="studio-shell">
      <CursorTrail />
      <StudioHeader />
      <StudioPage />
      <StudioFooter />
    </div>
  );
}
