# Chaos Cult HQ setup
1. Create a Supabase project. Run setup.sql once in its SQL editor (creates and seeds 24 products, media table, admin authorization policies and public media bucket).
2. Create your email/password user in Authentication > Users. Copy its UUID. In SQL editor run: `insert into public.store_admins(user_id) values ('YOUR-USER-UUID');` Disable public signups if not needed.
3. In config.js enter your project URL and public anon key. Never use a service role key in this file.
4. Deploy this entire folder to Vercel as a static website. Open /admin.html and sign in. Upload or edit products; reload the storefront to see changes. Admin access tokens are kept in memory and expire; sign in again if needed.
5. Add your authorized audio file at assets/radio.mp3. It is not included.
6. Cult TV: create a media entry with an MP4/WebM or image upload, or an Instagram link (opens externally). Optionally enter the product ID shown in admin to link the outfit. Videos load on selection only.
Without configuration the original catalog is shown and admin is disabled. A failed catalog request also falls back to the bundled catalog. Existing bags from earlier index-based versions are not migrated, to avoid wrong product assignments. Removing a product does not delete its uploaded file from storage. Manage unused files in Supabase. The current catalog uses one composite mockup per product; separate front/back assets, stock, analytics and automatic Instagram synchronization are not implemented. Instagram audit requires an export or authorized access.

## Instagram update
Run instagram-import.sql after setup.sql to seed three external Cult TV links. Review instagram-review.html from HQ. Candidate products are not published until artwork and price are verified. CDN URLs in the audit may expire. No stories/highlights were supplied.

## Catalog and radio update
Existing Supabase installations: run catalog-update.sql once. Instagram images are temporary CDN URLs, not verified downloads; replace with permanent uploads in admin. Four ambiguous/custom entries are inactive. Add authorized assets/radio.mp3 before deploying. Autoplay depends on browser permission.

## UI upgrade
The utility HUD groups radio, sound, Cult TV and bag. Admin supports manual creation, editing, duplication, publishing, removal and catalog JSON export. Category selection defaults to 200 MAD for tees and 280 MAD for hoodies; prices remain editable. No credentials are bundled. For existing configured deployments preserve your config.js and radio.mp3 when replacing files. No new database migration is needed for this UI update.
