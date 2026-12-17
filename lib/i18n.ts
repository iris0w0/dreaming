import type { SiteLang } from "@/lib/studio";

/**
 * English and Swedish wording for the studio pages.
 * English lives at "/" and "/commissions"; Swedish at "/sv" and "/sv/commissions".
 * middleware.ts sends visitors whose browser prefers Swedish to the Swedish pages,
 * and the EN / SV switch in the header remembers the visitor's own choice.
 */

export const localizedPaths = {
  home: { en: "/", sv: "/sv" },
  commissions: { en: "/commissions", sv: "/sv/commissions" },
} as const;

export type LocalizedPage = keyof typeof localizedPaths;

export function otherLang(lang: SiteLang): SiteLang {
  return lang === "en" ? "sv" : "en";
}

/** hreflang alternates for a page's metadata. */
export function languageAlternates(page: LocalizedPage, lang: SiteLang) {
  const paths = localizedPaths[page];
  return {
    canonical: paths[lang],
    languages: { en: paths.en, sv: paths.sv, "x-default": paths.en },
  };
}

const en = {
    nav: {
      label: "Studio navigation",
      home: "Snugspell Studio home",
      homeShort: "Home",
      commissions: "Commissions",
      shop: "Shop",
      shopLabel: "Shop ready-made pieces on Cay Collective",
      markets: "Markets",
      policies: "Policies",
      portfolio: "Iris’s portfolio",
      switchTo: "Svenska",
      switchLabel: "Visa sidan på svenska",
    },
    footer: {
      tagline: "Micro crochet and small games from Stockholm.",
      commissions: "Commissions",
      readyMade: "Cay Collective shop",
      artistAlley: "Artist Alley",
      markets: "Markets",
      portfolio: "Iris’s portfolio",
      shipping: "Shipping",
      returns: "Returns",
      terms: "Terms",
      privacy: "Privacy",
      email: "Email",
    },
    home: {
      kicker: "Snugspell Studio · Stockholm",
      titleStart: "Tiny crochet,",
      titleMiddle: "made ",
      titleEmphasis: "by hand.",
      lede: "I’m Iris. I crochet small things: accessories, little animals, and characters from anime and games. I also design games.",
      priceNote: (from: number, size: string) => `Custom crochet characters from ${from} kr · ${size} cm · made within a week once I start`,
      orderCta: "Order a custom character",
      readyMadeCta: "Shop ready-made pieces",
      workKicker: "What I do",
      workTitle: "Crochet, games, and some design work.",
      work: {
        crochet: {
          title: "Micro crochet",
          copy: "Keychains, flower earrings and bracelets, hats, small amigurumi, and accessories for people and pets. Most of it is made with tiny hooks and lace thread.",
          link: "Ready-made pieces on Cay Collective",
        },
        games: {
          title: "Games",
          copy: "I’m making Lost Yarnkeepers: Stockholm Stories, a crochet-themed collecting puzzle adventure.",
          link: "Wishlist it on Steam",
        },
        design: {
          title: "Game design help",
          copy: "Design documents, systems, and feature design for teams that need an extra designer for a while.",
          link: "Email me",
        },
      },
      commissionKicker: "Custom commissions",
      commissionTitle: "Your character, in crochet.",
      commissionCopy: (size: string) =>
        `Send me pictures of a character you love, from an anime, a game, or your oshi, and I’ll make a small crocheted version, about ${size} cm tall.`,
      simple: "Simple character",
      detailed: "Detailed character",
      around: (price: number) => `around ${price} kr`,
      commissionOrder: "I take orders on Artist Alley and ship from Stockholm to Sweden and the rest of Europe.",
      howItWorks: "How commissions work",
      orderOnArtistAlley: "Order on Artist Alley",
      questions: "Questions first?",
      askInstagram: "Message me on Instagram",
      eventsKicker: "Markets & fairs",
      eventsTitle: "Where to find me.",
      tbc: "(TBC)",
      noEvents: "No markets booked right now.",
      eventsFootnoteStart: "New dates go up on ",
      eventsFootnoteEnd: " first.",
    },
    commissions: {
      kicker: "Commissions · Stockholm",
      title: "Custom crochet characters",
      lede: "A tiny crocheted version of your favourite anime or game character, your oshi, or your own OC. I make each one by hand with lace thread and a very small hook.",
      pricesTitle: "Prices",
      tiers: [
        { name: "Simple character", detail: "Simple outfit and hair, few accessories." },
        { name: "Detailed character", detail: "Layered outfits, complex hair, props, or small accessories." },
      ],
      around: (price: number) => `around ${price} kr`,
      priceNote: "I confirm the final price before you pay, once I’ve seen your reference pictures. Shipping is added at checkout.",
      detailsTitle: "The details",
      details: (size: string) => [
        { term: "Size", value: `${size} cm tall` },
        { term: "Making time", value: "Ready within a week once I start. Your start date depends on my queue, and I’ll tell you when you order." },
        { term: "Shipping", value: "From Stockholm to Sweden and the rest of Europe." },
        { term: "Cancelling", value: "You can cancel before I start. Once I’ve started, a custom piece can’t be returned." },
      ],
      policiesLink: "Read the full policies",
      stepsTitle: "How it works",
      steps: [
        { title: "Send your references", copy: "Order on Artist Alley with pictures of your character from the front and the back. If you’d like to ask something first, message me on Instagram or by email." },
        { title: "I confirm the price and your slot", copy: "I look at the details and tell you the final price and when I can start." },
        { title: "You pay on Artist Alley", copy: "Payment goes through Artist Alley, and shipping is added at checkout." },
        { title: "I crochet your character", copy: "It’s ready within a week of starting." },
        { title: "I ship it from Stockholm", copy: "Packed safely and sent to you anywhere in Sweden or Europe." },
      ],
      galleryTitle: "Characters I’ve made",
      faqTitle: "Questions",
      faq: (size: string) => [
        { q: "Can you make my own OC or fursona?", a: "Yes. Send me pictures from a few angles and I’ll work from those." },
        { q: "How small is it?", a: `${size} cm tall, roughly the height of a thumb.` },
        { q: "Is this official merchandise?", a: "No. These are handmade fan pieces. I’m not connected to the companies that own the characters." },
        { q: "Can I order a gift for a certain date?", a: "Ask me before you order and I’ll tell you whether it fits my queue." },
      ],
      ctaTitle: "Ready to order?",
      ctaOrder: "Order on Artist Alley",
      ctaInstagram: "Ask on Instagram",
      ctaEmail: "Email me",
    },
  };

const sv: typeof en = {
    nav: {
      label: "Navigering",
      home: "Snugspell Studio, startsidan",
      homeShort: "Hem",
      commissions: "Beställ",
      shop: "Butik",
      shopLabel: "Köp färdiga saker på Cay Collective",
      markets: "Marknader",
      policies: "Villkor",
      portfolio: "Iris portfolio",
      switchTo: "English",
      switchLabel: "Show this page in English",
    },
    footer: {
      tagline: "Mikrovirkning och små spel från Stockholm.",
      commissions: "Beställningar",
      readyMade: "Butik på Cay Collective",
      artistAlley: "Artist Alley",
      markets: "Marknader",
      portfolio: "Iris portfolio",
      shipping: "Frakt",
      returns: "Returer",
      terms: "Villkor",
      privacy: "Integritet",
      email: "Mejl",
    },
    home: {
      kicker: "Snugspell Studio · Stockholm",
      titleStart: "Pyttesmå virkningar,",
      titleMiddle: "gjorda ",
      titleEmphasis: "för hand.",
      lede: "Jag heter Iris. Jag virkar små saker: accessoarer, små djur och figurer från anime och spel. Jag designar också spel.",
      priceNote: (from: number, size: string) => `Virkade figurer på beställning från ${from} kr · ${size} cm · klara inom en vecka när jag har börjat`,
      orderCta: "Beställ en egen figur",
      readyMadeCta: "Köp färdiga saker",
      workKicker: "Vad jag gör",
      workTitle: "Virkning, spel och lite design.",
      work: {
        crochet: {
          title: "Mikrovirkning",
          copy: "Nyckelringar, blomörhängen och armband, mössor, små amigurumi och accessoarer för människor och husdjur. Det mesta virkar jag med pyttesmå virknålar och spetsgarn.",
          link: "Färdiga saker på Cay Collective",
        },
        games: {
          title: "Spel",
          copy: "Jag gör Lost Yarnkeepers: Stockholm Stories, ett pusseläventyr med virktema där du samlar saker.",
          link: "Önskelista det på Steam",
        },
        design: {
          title: "Hjälp med speldesign",
          copy: "Designdokument, system och funktionsdesign för team som behöver en extra designer ett tag.",
          link: "Mejla mig",
        },
      },
      commissionKicker: "Beställningar",
      commissionTitle: "Din favoritfigur, virkad.",
      commissionCopy: (size: string) =>
        `Skicka bilder på en figur du älskar, från en anime, ett spel eller din oshi, så virkar jag en liten version, ungefär ${size} cm hög.`,
      simple: "Enkel figur",
      detailed: "Detaljerad figur",
      around: (price: number) => `cirka ${price} kr`,
      commissionOrder: "Jag tar emot beställningar på Artist Alley och skickar från Stockholm till hela Sverige och resten av Europa.",
      howItWorks: "Så går det till",
      orderOnArtistAlley: "Beställ på Artist Alley",
      questions: "Har du frågor först?",
      askInstagram: "Skriv till mig på Instagram",
      eventsKicker: "Marknader & mässor",
      eventsTitle: "Här hittar du mig.",
      tbc: "(preliminärt)",
      noEvents: "Inga marknader bokade just nu.",
      eventsFootnoteStart: "Nya datum kommer först på ",
      eventsFootnoteEnd: ".",
    },
    commissions: {
      kicker: "Beställningar · Stockholm",
      title: "Virkade figurer på beställning",
      lede: "En pytteliten virkad version av din favoritfigur från anime eller spel, din oshi eller din egen OC. Jag virkar varje figur för hand med spetsgarn och en mycket liten virknål.",
      pricesTitle: "Priser",
      tiers: [
        { name: "Enkel figur", detail: "Enkla kläder och frisyr, få accessoarer." },
        { name: "Detaljerad figur", detail: "Kläder i flera lager, avancerad frisyr, rekvisita eller små accessoarer." },
      ],
      around: (price: number) => `cirka ${price} kr`,
      priceNote: "Jag bekräftar det slutliga priset innan du betalar, när jag har sett dina referensbilder. Frakten läggs till i kassan.",
      detailsTitle: "Bra att veta",
      details: (size: string) => [
        { term: "Storlek", value: `${size} cm hög` },
        { term: "Tid", value: "Klar inom en vecka när jag har börjat. När jag kan börja beror på min kö, och det får du veta när du beställer." },
        { term: "Frakt", value: "Från Stockholm till hela Sverige och resten av Europa." },
        { term: "Avbokning", value: "Du kan avboka innan jag har börjat. När jag har börjat kan en beställd figur inte returneras." },
      ],
      policiesLink: "Läs alla villkor (på engelska)",
      stepsTitle: "Så går det till",
      steps: [
        { title: "Skicka referensbilder", copy: "Beställ på Artist Alley med bilder på figuren framifrån och bakifrån. Vill du fråga något först kan du skriva på Instagram eller mejla." },
        { title: "Jag bekräftar pris och plats i kön", copy: "Jag tittar på detaljerna och berättar vad det kostar och när jag kan börja." },
        { title: "Du betalar på Artist Alley", copy: "Betalningen går via Artist Alley, och frakten läggs till i kassan." },
        { title: "Jag virkar din figur", copy: "Den är klar inom en vecka från att jag börjar." },
        { title: "Jag skickar den från Stockholm", copy: "Väl förpackad, till dig var som helst i Sverige eller Europa." },
      ],
      galleryTitle: "Figurer jag har virkat",
      faqTitle: "Vanliga frågor",
      faq: (size: string) => [
        { q: "Kan du göra min egen OC eller fursona?", a: "Ja. Skicka bilder från några olika vinklar, så utgår jag från dem." },
        { q: "Hur liten är den?", a: `${size} cm hög, ungefär lika hög som en tumme.` },
        { q: "Är det här officiellt merchandise?", a: "Nej. Det är handgjorda fanfigurer, och jag har ingen koppling till företagen som äger figurerna." },
        { q: "Kan jag beställa en present till ett visst datum?", a: "Fråga mig innan du beställer, så berättar jag om det hinns med i min kö." },
      ],
      ctaTitle: "Vill du beställa?",
      ctaOrder: "Beställ på Artist Alley",
      ctaInstagram: "Fråga på Instagram",
      ctaEmail: "Mejla mig",
    },
  };

export const copy: Record<SiteLang, typeof en> = { en, sv };
