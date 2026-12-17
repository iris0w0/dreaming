# Iris portfolio + Snugspell Studio

This Next.js project uses Snugspell Studio as the main website and keeps Iris’s existing personal portfolio as a separate click-through area.

## Main routes

- `/` — Snugspell Studio home
- `/portfolio` — Iris’s personal portfolio
- `/studio` — alternate route to the Snugspell Studio home
- `/studio/shop` and `/studio/shop/[slug]` — redirect to the Artist Alley shop (https://artistalley.org/@snugspell-studio)
- `/studio/policies` — shipping, returns, sales terms, product notice, and privacy draft
- `/studio/admin` — private, password-protected catalog drafting tool (intentionally omitted from public navigation)

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Shop link and markets

- The shop link used in the header, home page, footer and policies is `shopUrl` in `lib/studio.ts`.
- Upcoming markets are listed in `content/studio-events.json`. Add one entry per event:

  ```json
  { "name": "Market name", "startDate": "2027-03-20", "endDate": "2027-03-21", "time": "11:00–16:00", "place": "Venue, Stockholm", "url": "https://..." }
  ```

  `endDate`, `time` and `url` are optional. Past events disappear from the home page automatically (the page re-renders hourly).

  If the dates aren't announced yet, use `dateText` instead of `startDate`, plus a `sortDate` that sets the order and the day the entry stops showing. Add `"tbc": true` for events you haven't confirmed; they show "(TBC)" and a dashed outline:

  ```json
  { "name": "DreamHack Stockholm", "dateText": "Late 2027", "sortDate": "2027-12-15", "place": "Stockholm", "tbc": true }
  ```

## Crochet photo gallery

The swipeable gallery next to the commission text reads `content/studio-gallery.json`. To add a photo, put it in `public/images/` and add an entry:

```json
{ "src": "/images/your-photo.jpg", "alt": "Short description of the photo" }
```

The order in the file is the order in the gallery.

## Catalog workflow (no longer used on public pages)

The public studio pages read products from `content/studio-products.json`. The catalog manager can draft, preview, and export a replacement file with that exact name.

1. Add `ADMIN_USER` and `ADMIN_PASSWORD` to `.env.local` for local use, and configure the same variables in Vercel before using the production catalog manager. The manager is disabled in every environment when either value is missing.
2. Open `/studio/admin`, edit the catalog, and choose **Save drafts** to retain work in that browser.
3. Choose **Export JSON** and replace `content/studio-products.json` with the exported file.
4. Commit and push the change. The existing GitHub → Vercel workflow publishes the catalog update.

The manager never stores customer details, payment details, or secrets. In production it is disabled with a `503` response until both admin variables are configured.

## Checkout recommendation

The product model accepts either a Stripe Payment Link or a marketplace listing URL in `paymentUrl`. Stripe Payment Links are the recommended first step because they have no monthly platform fee in Sweden, can collect delivery addresses, and can offer configured shipping rates. A Tradera listing can be used instead for products where marketplace discovery is more important.

Product name, price, card and full descriptions, cover image, gallery, materials, dimensions, preparation time, care instructions, safety notice, packed weight, availability, made-to-order status, and checkout link are editable in the catalog manager. Draft products are excluded from public pages.

Public pages do not display a postage table. The exact delivery option and price must be configured in the chosen checkout so that it appears only after the customer supplies a delivery address. `content/shipping-rates.json` remains an internal PostNord reference for that checkout configuration.

Only set a product to `available` after its price, product/safety information, fulfilment time, shipping countries, and payment link have been verified.

## Before opening the shop

Verify the supplied business and VAT details, public return address, and policies with a Swedish/EU ecommerce professional. Confirm current PostNord prices and Stripe shipping settings, define fulfilment times, and add product-specific material, dimension, care, safety, and manufacturer information.

## Validation

Run the production build:

```bash
npm run build
```

See `TEST_REPORT.md` for the latest completed checks.

## Languages and SEO

- English pages: `/` and `/commissions`. Swedish pages: `/sv` and `/sv/commissions`.
  All wording lives in `lib/i18n.ts`; commission prices and size live in `commission` in `lib/studio.ts`.
- `middleware.ts` sends visitors whose browser prefers Swedish to the Swedish page the first time.
  The EN / SV button in the header saves the visitor's choice in a cookie, so it wins from then on.
  Search engines are never redirected, and each page lists its other-language version (hreflang).
- `app/sitemap.ts` and `app/robots.ts` serve `/sitemap.xml` and `/robots.txt`.
- Share previews use `public/images/og-snugspell.jpg` (1200×630), set in `lib/seo.ts`.
- Structured data for Google: the studio (`organizationData`) on the home page and the
  commission service with its price range on the commissions pages, in `lib/structured-data.ts`.
- For Swedish event dates that are only a month, add `dateTextSv` next to `dateText` in
  `content/studio-events.json` (e.g. `"dateTextSv": "juli 2027"`).
