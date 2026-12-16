# Chaos Cult storefront demo — Sensory Relics

The storefront-demo branch is a separate demonstration, not the live ViceCult checkout or inventory. It includes the 47-product catalogue snapshot plus ten local latest-drop hoodies. The demo merges those ten into successful read-only live catalogue refreshes. No production database writes or order submissions.

Visual direction: black and graphite editorial storefront, official original chrome logo, acid-green CTAs, true-colour mockups, front/back views from the original split images, responsive collections and shopping bag.

New collection name Sensory Relics and unnamed file titles Sonic, Neural, Vortex, Hypnosis — Crimson are proposed working names. Venom, Obsession, Overload, Hypnosis, Ascension and Euphoria come from the supplied filenames. Demo price 280 MAD each, consistent with the recent hoodie drop pricing; no verified stock count or real checkout. Full original WebP files stored byte-for-byte under assets/drops/sensory-relics/.

Test: node test-demo-v2.cjs (mock-DOM functional checks). Browser viewport testing remains necessary due to protected Vercel preview and unavailable local Chromium binary.

## Graphic T-shirt artwork repair
Ten original Instagram product images were recovered directly from the brand's original posts, verified visually, and saved without alteration in assets/tees/. The catalogue snapshot and read-only live refresh both use these local images rather than expiring Instagram links. Azazel uses the existing repository product-10.webp asset. No product copy, pricing, IDs, availability flags or production database records were changed.
