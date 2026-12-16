# Chaos Cult production storefront

Based on the verified storefront-demo commit, preserving the original assets, 57-item initial catalogue, latest Sensory Relics drop and all 20 T-shirts. The existing read-only catalogue connection supplies actual product metadata, while original artwork remains repository-hosted. For matching latest-drop rows, current active status and prices take precedence over the bundled defaults. No database write is made. Sizes and delivery availability are confirmed by the merchant.

The order dialog directs customers to the existing published WhatsApp business number via the existing order-request approach; it does not auto-send messages, reserve stock, collect payments or claim that an order is confirmed. The live domain is intended to be chaoscult.vercel.app. Free delivery in Casablanca is from the recent drop copy; other delivery terms are to be confirmed.

Tests: node test-storefront-production.cjs. Production domain switching requires the Vercel project owner's access. Keep existing deployment available for rollback.
