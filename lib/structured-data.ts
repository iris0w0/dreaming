import { commission, studioDetails, type SiteLang } from "@/lib/studio";
import { localizedPaths } from "@/lib/i18n";

const site = studioDetails.siteUrl;

export const organizationId = `${site}/#organization`;

export function organizationData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: studioDetails.name,
    url: site,
    logo: `${site}/images/snugspell-logo.png`,
    image: `${site}/images/og-snugspell.jpg`,
    description:
      "Handmade micro crochet and custom crochet characters by Iris in Stockholm, plus small games and game design help.",
    email: studioDetails.email,
    address: { "@type": "PostalAddress", addressLocality: "Stockholm", addressCountry: "SE" },
    areaServed: ["SE", "Europe"],
    founder: {
      "@type": "Person",
      name: "Jingyi (Iris) Zhang",
      url: `${site}/portfolio`,
    },
    sameAs: [studioDetails.instagram, studioDetails.shopUrl, studioDetails.readyMadeShopUrl],
  };
}

export function commissionServiceData(lang: SiteLang) {
  const sv = lang === "sv";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: sv ? "Virkade figurer på beställning" : "Custom crochet character commissions",
    serviceType: sv ? "Virkad figur på beställning" : "Custom crochet figure",
    description: sv
      ? `Handvirkade figurer, ${commission.sizeCm} cm, efter dina referensbilder på figurer från anime, spel, din oshi eller din OC.`
      : `Hand-crocheted figures, ${commission.sizeCm} cm tall, made from your reference pictures of anime and game characters, oshi, or OCs.`,
    url: `${site}${localizedPaths.commissions[lang]}`,
    provider: { "@id": organizationId },
    areaServed: ["SE", "Europe"],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "SEK",
      lowPrice: commission.simplePriceSek,
      highPrice: commission.detailedPriceSek,
      url: studioDetails.shopUrl,
    },
  };
}
