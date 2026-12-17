import { permanentRedirect } from "next/navigation";

// The studio home page lives at "/". Keep old /studio links working.
export default function StudioIndex() {
  permanentRedirect("/");
}
