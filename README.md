# Iris portfolio + Snugspell Studio

This Next.js project uses Snugspell Studio as the main website and keeps Iris’s existing personal portfolio as a separate click-through area.

## Main routes

- `/` — Snugspell Studio home
- `/portfolio` — Iris’s personal portfolio
- `/studio` — alternate route to the Snugspell Studio home
- `/studio/shop` — collection preview and future checkout links
- `/studio/shop/[slug]` — full product detail pages
- `/studio/policies` — shipping, returns, sales terms, product notice, and privacy draft
- `/studio/admin` — private, password-protected catalog drafting tool (intentionally omitted from public navigation)

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Catalog workflow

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
