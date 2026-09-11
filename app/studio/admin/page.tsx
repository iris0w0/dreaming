import type { Metadata } from "next";
import StudioAdmin from "./studio-admin";

export const metadata: Metadata = {
  title: "Catalog manager",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <StudioAdmin />;
}
