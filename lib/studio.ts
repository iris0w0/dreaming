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
  /** Ready-made pieces. */
  readyMadeShopUrl: "https://caycollective.com/collections/snugspell-studio",
  steamUrl: "https://store.steampowered.com/app/4169020/Lost_Yarnkeepers_Stockholm_Stories/",
  siteUrl: "https://www.snugspellstudio.se",
  legalName: "Snugspell Studio",
  organisationNumber: "980921-2500",
  vatNumber: "SE980921250001",
  email: "irisdreamingland@gmail.com",
  returnAddress: "KUNGSHOLMSTORG 6C LGH 1101, 112 21 STOCKHOLM, Sweden",
};

/**
 * Markets and fairs, edited in content/studio-events.json. Dates are YYYY-MM-DD.
 *
 * - Known dates: give `startDate` (and `endDate` for events longer than one day).
 * - Dates not announced yet: give `dateText` (e.g. "July 2027") instead, plus
 *   `sortDate`, which sets the order and the day the entry stops showing.
 * - `tbc: true` marks an event you might do but haven't confirmed; it shows "(TBC)".
 * - `time` and `url` are optional.
 */
export type StudioEvent = {
  name: string;
  /** Swedish version of dateText, e.g. "juli 2027". */
  dateTextSv?: string;
  startDate?: string;
  endDate?: string;
  dateText?: string;
  sortDate?: string;
  tbc?: boolean;
  time?: string;
  place: string;
  url?: string;
};

function orderDate(event: StudioEvent) {
  return event.startDate ?? event.sortDate ?? "9999-12-31";
}

function lastDate(event: StudioEvent) {
  return event.endDate ?? event.startDate ?? event.sortDate ?? "9999-12-31";
}

const studioEvents = (eventData as StudioEvent[])
  .slice()
  .sort((a, b) => orderDate(a).localeCompare(orderDate(b)));

function todayInStockholm() {
  // en-CA gives YYYY-MM-DD, which compares correctly as a string.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Stockholm" }).format(new Date());
}

/** Events that have not finished yet (an event stays listed through its last day). */
export function getUpcomingEvents() {
  const today = todayInStockholm();
  return studioEvents.filter((event) => lastDate(event) >= today);
}

export type SiteLang = "en" | "sv";

/** Custom crochet character commissions: one source for every page. */
export const commission = {
  simplePriceSek: 210,
  detailedPriceSek: 310,
  sizeCm: "2–5",
};

function formatDay(date: string, withYear: boolean, lang: SiteLang = "en") {
  const parts = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${date}T12:00:00Z`));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  // Some browsers write September as "Sept"; keep every month to three letters.
  const clean = (value: string) => value.replace(".", "").slice(0, 3);
  const day = `${clean(part("weekday"))} ${part("day")} ${clean(part("month"))}`;
  return withYear ? `${day} ${part("year")}` : day;
}

/** "Sat 12 Dec 2026", "Sat 8 May – Sun 9 May 2027", or the event's dateText. */
export function formatEventDates(event: StudioEvent, lang: SiteLang = "en") {
  if (!event.startDate) {
    if (lang === "sv") return event.dateTextSv ?? event.dateText ?? "Datum kommer";
    return event.dateText ?? "Date to be announced";
  }
  if (!event.endDate || event.endDate === event.startDate) return formatDay(event.startDate, true, lang);
  return `${formatDay(event.startDate, false, lang)} – ${formatDay(event.endDate, true, lang)}`;
}
