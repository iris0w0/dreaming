import type { Metadata } from "next";

export const ogImages = [
  {
    url: "/images/og-snugspell.jpg",
    width: 1200,
    height: 630,
    alt: "Snugspell Studio logo next to tiny handmade crochet characters on a crocheted moss landscape",
  },
];

/**
 * Open Graph data for a page. A page's openGraph replaces the layout's
 * completely, so every page passes the shared image and site name again.
 */
export function pageOpenGraph(og: {
  title: string;
  description: string;
  url: string;
  locale: "en_GB" | "sv_SE";
}): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: "Snugspell Studio",
    images: ogImages,
    alternateLocale: og.locale === "en_GB" ? ["sv_SE"] : ["en_GB"],
    ...og,
  };
}
