# Chaos Cult — Obsidian Glass demo
Preview-only branch. The original public domain and production branch are untouched.

## Iteration 2: mixed liquid glass and chrome
The first prototype's WebGL orbit, moving drips, cursor reactive effects, scaling and page sweep were removed at the owner's request. The current skin uses static asymmetric smoked-glass surfaces, low-opacity layered highlights, metallic edge bevels, selectively blurred navigation/cart and restrained collection tinting. All animations are disabled, including image zoom on hover and smooth scrolling. No WebGL contexts, animation loop or new dependencies.

The original logo, assets, 57-product snapshot, collections, sizes, prices, data client, routes and WhatsApp order flow remain unchanged. All paired image detail controls are retained. A small UI-only change makes catalogue scrolling immediate. The preview remains noindex.

Run `node --check liquid-metal.js` and `node test-storefront-production.cjs`. Do not send an actual WhatsApp order while testing.
