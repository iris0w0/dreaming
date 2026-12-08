import { redirect } from "next/navigation";
import { studioDetails } from "@/lib/studio";

// The old product preview pages now send visitors to the Artist Alley shop.
export default function ProductDetailPage() {
  redirect(studioDetails.shopUrl);
}
