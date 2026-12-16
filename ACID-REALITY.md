# CHAOS CULT V4 — ACID REALITY (preview only)
Based on liquid-metal-demo, with catalogue and ordering logic preserved. 
- React Bits LiquidChrome adapted with colored directional reflections and animated SDF chrome, thorns, connected drops and thin glass UI. One WebGL context.
- React Bits AnimatedContent / GSAP, and CircularCarousel (lazy 3D collection navigation). See v4/vendor/LICENSE.md.
- Original logo and product assets remain untouched, with live catalogue bridge; static catalogue and order flow are independent of React and WebGL.
- Reduced-motion and offscreen/hidden-page handling; mobile adaptive resolution.
- npm ci; npm run build; npm test. Build copies existing static assets and routes into dist, then bundles React.
- No production deployment or database/API modifications. Preview is noindex.
