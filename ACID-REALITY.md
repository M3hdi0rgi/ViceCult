# CHAOS CULT V4 — ACID REALITY (preview only)
Based on liquid-metal-demo, with catalogue and ordering logic preserved. 
- React Bits LiquidChrome adapted with colored directional reflections and animated SDF chrome, thorns, connected drops and thin glass UI. One WebGL context.
- React Bits AnimatedContent / GSAP, and CircularCarousel (lazy 3D collection navigation). See v4/vendor/LICENSE.md.
- Original logo and product assets remain untouched, with live catalogue bridge; static catalogue and order flow are independent of React and WebGL.
- Reduced-motion and offscreen/hidden-page handling; mobile adaptive resolution.
- npm ci; npm run build; npm test. Build copies existing static assets and routes into dist, then bundles React.
- No production deployment or database/API modifications. Preview is noindex.

## V4.1
- Higher-resolution adaptive chrome rendering, smoother organic contours and wider specular reflections.
- Existing split mockups display the back first in the hero, featured exhibition, catalogue and product details. Front/both remain available; image files are unchanged.
- React Bits Magnet on the primary CTA and GlareHover on CTA/featured frames (reflections never overlap the product photograph).
- Mobile featured rail scrolls horizontally, while the page itself fits the viewport.
- Desktop and mobile browser checks cover view selection, product switching, size selection, cart and order summary.

## V4.2 — performance mode
- Offline-rendered loops from the V4.1 LiquidChrome shader (desktop and mobile), with sharp WebP first-frame posters. Browser uses video decoding instead of running the multi-pass WebGL shader.
- No initial React, GSAP or WebGL runtime. Featured cards render natively with the existing catalogue; hover and magnet effects are adaptive CSS/transform interactions. React Bits CircularCarousel is opt-in via Explore in 3D, with autoplay disabled.
- Media starts after initial load/idle and pauses during scrolling, when dialogs open, when offscreen or in a hidden tab. Slow connections, data saver and reduced motion keep the static poster.
- All original product files and purchase flow remain unchanged.

## V4.3 — sculpted chrome refit
- New original decorative chrome artwork, generated from the approved visual concept (no brand mark, products, or text in the decorative asset). Optimized transparent WebP used for the page and product frame.
- Reference-inspired condensed typography, chrome-glass navigation, enlarged logo, liquid acid CTA, elaborate sculptural hero frame and refined metallic campaign card edges.
- Desktop hero and featured exhibition show the unchanged original front/back mockups together, as in the concept. Mobile hero and product detail open on the back view; all existing view controls remain.
- Preserved V4.2 performance architecture: no runtime WebGL, native catalogue and on-demand 3D explorer. Decorative artwork is static over the existing lazy video. No product image filtering or modification.
- Oswald font licensed under SIL OFL (see v4-media/OFL-Oswald.txt).
