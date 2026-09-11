# Snugspell Studio test report

Tested on 11 September 2026.

## Result

The production build completes successfully and all public routes respond with `200`. The company home, shop preview, policies, and catalog manager were visually inspected in both mobile and desktop layouts.

## Passed checks

- Snugspell Studio is the main page at `/`; the existing personal portfolio remains available at `/portfolio` and links back to the studio.
- `/`, `/portfolio`, `/studio`, `/studio/shop`, and `/studio/policies` render successfully.
- Navigation between studio home, shop, product details, policies, and the personal portfolio works; the private catalog URL is omitted from public navigation.
- Product cards render all three existing handmade-work images with meaningful alternative text.
- Product price, short and full descriptions, image and gallery paths, materials, dimensions, preparation time, care, safety notice, packed weight, status, and payment link are configurable in the catalog manager.
- Public pages contain no postage price table; product and policy pages state that the exact option and charge appear at checkout after the delivery address is entered.
- No active buy button is shown for preview products.
- Each public product card opens a generated detail route with description, materials, dimensions, preparation, care, safety, and address-based checkout messaging.
- Catalog editor updates the live card preview for name, slug, price, availability, made-to-order state, image path, and payment URL.
- Catalog drafts save to browser storage and reload into the editor.
- Catalog export produces the same JSON structure used by the public shop.
- Admin protection applies locally and in production: it returns `503` when credentials are not configured, `401` without valid credentials, and `200` with valid credentials.
- Mobile check at 375 × 812: header, hero, calls to action, product manager, and public bottom navigation remain usable without a horizontal scrollbar.
- Desktop check at 1440 × 1000: hero, image composition, navigation, and calls to action render correctly.
- TypeScript validation passes.
- Production build generates the studio home, portfolio, shop, product detail pages, policies, catalog manager, and the protection middleware.

## Existing non-blocking warnings

The build reports a font-loading lint warning plus warnings in the original portfolio code about several plain `<img>` elements and three React effect dependency patterns. They do not stop the build. Current studio product images use optimized Next.js images.

## Launch blockers intentionally left visible

- Product prices, materials, dimensions, safety warnings, production times, and checkout shipping configuration need owner confirmation.
- Real Stripe Payment Links or Tradera listing URLs have not been created.
- The supplied business identity, VAT information, public return address, and legal text should be reviewed for the exact Swedish business form, products, taxes, and destination countries before checkout is enabled.
