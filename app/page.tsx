import type { Metadata } from "next";
import StudioFooter from "@/components/studio/StudioFooter";
import StudioHeader from "@/components/studio/StudioHeader";
import StudioPage from "./studio/page";

export const metadata: Metadata = {
  title: "Snugspell Studio",
  description:
    "Original games, thoughtful design, and handmade characters from Snugspell Studio in Stockholm.",
};

export default function HomePage() {
  return (
    <div className="studio-shell">
      <StudioHeader />
      <StudioPage />
      <StudioFooter />
    </div>
  );
}
