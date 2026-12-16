# Chaos Cult — liquid metal demo
Preview-only branch based on the active storefront commit 25bd30446e376d772f0c1600933415f710651307. Never merge or promote without owner review.

## Architecture
No framework migration or new packages: the original storefront is HTML/CSS/vanilla JS. The new `liquid-metal.css` and `liquid-metal.js` contain an isolated design system. Existing catalogue, images, data client, routes, price and order logic are unchanged. The demo is noindex; the existing canonical URL is retained.

- LiquidMetalBorder / DrippingChromeFrame: reusable SVG organic rim, layered chrome highlights, connected drops and optional hover movement.
- MercuryButton / LiquidNavigation / LiquidCartDrawer: interactive frames and accessible original controls.
- ChromeLogo: original logo displayed unmodified in a separate procedural WebGL sculpture. Uses signed distance, convex height field, normal calculation, reflection vectors and studio environment lighting; max 1 context and 640 × 240 canvas; 24–30 FPS cap; paused outside viewport/hidden; static SVG on reduced motion, data saving or GPU failure.
- MetallicProductCard / CollectionMaterialProvider: collection accents and repeated-frame enhancement after render; photos unaffected; existing product detail views and full mockup retained.
- MetallicPageTransition: non-blocking 550 ms decorative wave between catalogue selections; no navigation delays.

## Verify
`node --check liquid-metal.js` and `node test-storefront-production.cjs` from the repository root. Existing regression test covers catalogue counts, T-shirt asset integrity, filters, front/back, sizing, cart quantity, order URL and read-only catalogue refresh. Do not send a real order while testing.
