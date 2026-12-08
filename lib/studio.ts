import productData from "@/content/studio-products.json";
import eventData from "@/content/studio-events.json";

export type StudioProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  priceSek: number | null;
  status: "draft" | "coming-soon" | "available" | "sold-out";
  category: "handmade" | "game" | "service";
  image: string;
  galleryImages?: string[];
  paymentUrl?: string;
  madeToOrder?: boolean;
  shippingWeightKg?: number;
  materials?: string;
  dimensions?: string;
  productionTime?: string;
  careInstructions?: string;
  safetyNotice?: string;
};

// Kept for the private catalog manager at /studio/admin. The public site now
// sends shoppers to Artist Alley instead of showing these products.
export const studioProducts = productData as StudioProduct[];
export const publicStudioProducts = studioProducts.filter((product) => product.status !== "draft");

export function getStudioProduct(slug: string) {
  return studioProducts.find((product) => product.slug === slug);
}

export const studioDetails = {
  name: "Snugspell Studio",
  location: "Stockholm, Sweden",
  instagram: "https://www.instagram.com/snugspell_studio/",
  shopUrl: "https://artistalley.org/@snugspell-studio",
  legalName: "Snugspell Studio",
  organisationNumber: "980921-2500",
  vatNumber: "SE980921250001",
  email: "irisdreamingland@gmail.com",
  returnAddress: "KUNGSHOLMSTORG 6C LGH 1101, 112 21 STOCKHOLM, Sweden",
};

/**
 * Markets and fairs, edited in content/studio-events.json.
 * Dates are YYYY-MM-DD. `endDate` is only needed for events longer than one day;
 * `time` and `url` are optional.
 */
export type StudioEvent = {
  name: string;
  startDate: string;
  endDate?: string;
  time?: string;
  place: string;
  url?: string;
};

const studioEvents = (eventData as StudioEvent[])
  .slice()
  .sort((a, b) => a.startDate.localeCompare(b.startDate));

function todayInStockholm() {
  // en-CA gives YYYY-MM-DD, which compares correctly as a string.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Stockholm" }).format(new Date());
}

/** Events that have not finished yet (an event stays listed through its last day). */
export function getUpcomingEvents() {
  const today = todayInStockholm();
  return studioEvents.filter((event) => (event.endDate ?? event.startDate) >= today);
}

function formatDay(date: string, withYear: boolean) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${date}T12:00:00Z`));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = `${part("weekday")} ${part("day")} ${part("month")}`;
  return withYear ? `${day} ${part("year")}` : day;
}

/** "Sat 12 Dec 2026" or "Sat 19 Dec – Sun 20 Dec 2026". */
export function formatEventDates(event: StudioEvent) {
  if (!event.endDate || event.endDate === event.startDate) return formatDay(event.startDate, true);
  return `${formatDay(event.startDate, false)} – ${formatDay(event.endDate, true)}`;
}
