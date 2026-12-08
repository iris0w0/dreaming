import { redirect } from "next/navigation";
import { studioDetails } from "@/lib/studio";

// The shop now lives on Artist Alley. Old links to /studio/shop go there.
export default function ShopPage() {
  redirect(studioDetails.shopUrl);
}
