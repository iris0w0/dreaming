import type { MetadataRoute } from "next";

const site = "https://www.snugspellstudio.se";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const localized = (en: string, sv: string, priority: number) =>
    [en, sv].map((path) => ({
      url: `${site}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages: { en: `${site}${en}`, sv: `${site}${sv}` } },
    }));

  return [
    ...localized("/", "/sv", 1),
    ...localized("/commissions", "/sv/commissions", 0.9),
    { url: `${site}/studio/policies`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/portfolio`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
