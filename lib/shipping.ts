import shippingData from "@/content/shipping-rates.json";

export type ShippingRegion = (typeof shippingData.regions)[number];

export const shippingConfig = shippingData;

export function getShippingRate(weightKg: number, regionId: "sweden" | "europe") {
  const region = shippingData.regions.find((item) => item.id === regionId);
  if (!region) return null;
  return region.rates.find((rate) => weightKg <= rate.maxWeightKg) ?? null;
}
