import productData from "@/content/studio-products.json";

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

export const studioProducts = productData as StudioProduct[];
export const publicStudioProducts = studioProducts.filter((product) => product.status !== "draft");

export function getStudioProduct(slug: string) {
  return studioProducts.find((product) => product.slug === slug);
}

export const studioDetails = {
  name: "Snugspell Studio",
  location: "Stockholm, Sweden",
  instagram: "https://www.instagram.com/snugspell_studio/",
  legalName: "Snugspell Studio",
  organisationNumber: "980921-2500",
  vatNumber: "SE980921250001",
  email: "irisdreamingland@gmail.com",
  returnAddress: "KUNGSHOLMSTORG 6C LGH 1101, 112 21 STOCKHOLM, Sweden",
};
