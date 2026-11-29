# AAVIRA — Elegance, Every Day.

AAVIRA is an affordable premium women's fashion brand in development. This repository contains the first version of its storefront. The long-term goal is a reliable online shop that the owner can operate for real customers, from product updates and inventory through orders, fulfilment, and customer support.

> **Current status:** The website remains a frontend prototype, not a production store. Its shopping bag is saved in the current browser. A Supabase development project URL and publishable key are configured in the browser, and the client scaffold has been verified in a headless browser. An initial database/RLS migration is prepared in `supabase/migrations/`, but it has **not** been applied to the hosted project. No product queries, checkout, payments, inventory workflow, customer accounts, newsletter delivery, or order fulfilment are connected yet.

## Brand

- **Audience:** Modern women aged 20–35
- **Positioning:** Affordable premium fashion
- **First collection:** The Everyday Edit
- **Design direction:** Editorial, elegant, minimal, modern, and mobile-first

### Visual identity

| Element | Brand choice |
| --- | --- |
| Ivory | `#F1EAE0` |
| Deep Espresso | `#29251F` |
| Warm Taupe | `#A68B70` |
| Muted Champagne | `#B49A67` |
| Headings | Playfair Display |
| Body text | DM Sans |

Keep this identity consistent. Ask before changing the brand palette or typography.

## What the current prototype includes

- Responsive editorial homepage with category, collection, story, and product sections.
- Mobile navigation, live product search, category filtering, wishlist selection, and product sorting by price or name.
- A shopping bag preview with quantity controls, subtotal, and browser-local persistence.
- A newsletter form that validates the email field and explains that sign-up is not connected.
- Responsive layouts for desktop and mobile screens.
- A Supabase browser client scaffold using the official JavaScript SDK from a pinned CDN URL. It is initialized from public project settings and is not yet used by the storefront interactions.

The current interactions demonstrate the intended experience. They do not create real orders or send customer information to AAVIRA.

## Technology and approved architecture

- HTML5
- CSS3
- Vanilla JavaScript
- Supabase PostgreSQL, Auth, Storage, and Edge Functions are the approved backend direction.
- The current Supabase JavaScript SDK is loaded from a pinned CDN URL; there is no npm package or build step.

The approved storefront remains HTML/CSS/vanilla JavaScript. Do not introduce React, Next.js, Express, or another framework/backend without separate approval. The development project is configured in `supabase-config.js` with its public project URL and publishable key. Those values are visible to browser users by design; never put a service-role/secret key, database password, or payment credential in frontend code.

The database migration is only prepared locally. It must be reviewed and applied to the development Supabase project through an authorized migration workflow before the schema or RLS policies can be considered active. No production project has been configured.

## Project structure

```text
aavira-nepal/
├── index.html       # Storefront markup and content
├── style.css        # Brand styles and responsive layouts
├── script.js        # Frontend interactions
├── supabase-client.js # Shared browser client initialization
├── supabase-config.js # Public development project settings only
├── supabase/
│   └── migrations/
│       └── 20261129000000_initial_store_schema.sql # Initial schema and RLS policies; not yet applied
├── README.md        # Project overview and roadmap
├── AGENTS.md        # Development guidance and staged business roadmap
├── .editorconfig    # Shared editor formatting rules
└── .gitignore       # Files Git should leave untracked
```

## Run the prototype

Clone the repository and open `index.html` in a modern browser. For a more convenient development workflow, open the project folder in Visual Studio Code and use the Live Server extension if it is already installed.

```bash
git clone https://github.com/pramod2026-ops/aavira-nepal.git
cd aavira-nepal
```

No package installation or build step is required for the current static frontend. The Supabase SDK is loaded from jsDelivr, so using the configured client requires an internet connection.

## Development history and current state

- **2026-11-28:** The repository history records the initial project, the storefront build, browser-local bag/search interactions, and project roadmap documentation.
- **2026-11-29:** The storefront gained category filtering, product sorting, filter feedback/empty states, and focus styling. The Supabase browser scaffold was added and configured for the development project; headless-browser verification confirmed the SDK loaded and the client initialized.
- **2026-11-29:** An initial SQL migration was prepared for products, variants, images, inventory, orders, order items, payment records, shipments, admin allow-listing, and RLS. It has not been applied to Supabase. There are no active tables or policies verified in the hosted project.

### Follow this order next

1. Review and apply the migration to the development project through an authorized Supabase workflow. Add the owner to the admin allow-list only after creating the Auth user; then test anonymous and administrator access.
2. Add the approved product catalogue and real image assets to the database/storage after confirming product details, prices, variants, stock, and photography rights.
3. Connect the existing vanilla storefront to published catalogue data; build product details and size/color selection without trusting browser prices or stock.
4. Implement protected admin sign-in and product/inventory/order management. Keep customer/order/payment/shipping records inaccessible to anonymous users.
5. Implement guest checkout through an Edge Function that validates prices and stock server-side. Start with COD and manually verified payments; add gateway or courier APIs only after merchant/provider approval and test access.
6. Test full order and recovery flows in development/staging, configure production separately, and launch only after customer policies, support, fulfilment, backups, and security have been verified.

The current migration does not provide guest order submission, an admin UI, Auth configuration, Storage buckets/policies, or Edge Functions. Do not describe those features as working until implemented and tested.

## Roadmap to a real clothing business

The work is planned in stages. The stages help keep the storefront useful while ensuring that real orders are not accepted before the business and operations are ready.

### Stage 1 — Define the business and customer offer

Confirm the first sales market, currency, dispatch location, delivery areas, launch budget, initial collection, product details, pricing, sizes, stock, customer support, shipping, and return approach. Avoid inventing product or policy information.

**Milestone:** The first catalogue and customer offer are specific enough to implement accurately.

### Stage 2 — Build and review the storefront

Improve product browsing, product detail pages, size and color selection, size guidance, search, mobile layouts, accessibility, and properly licensed product photography. Test realistic journeys on phones and desktop browsers.

**Milestone:** A customer can understand each product, price, available option, and next action before buying.

### Stage 3 — Choose the commerce architecture

Compare a hosted commerce platform with a custom application using confirmed market and provider availability, cost, workload, and the owner's needs. A managed platform may reduce the operational and security burden for a first launch. Keep the current vanilla frontend until the owner approves a platform or framework change.

**Milestone:** The owner understands and approves the platform, expected costs, provider dependencies, and maintenance needs.

### Stage 4 — Add catalogue, inventory, and administration

Create reliable product and variant data for sizes, colors, prices, images, and stock. Provide a protected way to manage products and orders without editing website source files. Prevent unavailable items from being sold, including when multiple customers order at the same time.

**Milestone:** The owner can safely maintain real catalogue and inventory information through the chosen workflow.

### Stage 5 — Connect checkout, payment, and fulfilment

Use a payment provider that supports the confirmed business location and customer markets. Handle payment confirmation on the trusted platform or server, and never store card details or expose secret keys in frontend code. Add accurate delivery costs, order confirmations, fulfilment status, shipping updates, cancellations, returns, and refunds.

**Milestone:** End-to-end test orders and payment failure, cancellation, and refund cases work without processing live customer payments.

### Stage 6 — Verify and launch

Prepare the domain, HTTPS, backups, access controls, monitoring, and recovery plan. Test product options, stock, cart, checkout, notifications, fulfilment, accessibility, and mobile performance. Publish accurate contact, privacy, terms, shipping, and returns information based on the actual markets and current requirements. Launch in a controlled way and monitor customer experience and operations.

**Milestone:** The owner can receive, fulfil, support, refund, and reconcile real orders, and all critical customer journeys have been tested in the production setup.

### Stage 7 — Operate and improve

Review sales, inventory, delivery, returns, customer questions, and site issues regularly. Use customer feedback to improve product information, photography, sizing guidance, merchandising, and usability. Maintain the platform, backups, access controls, and business policies.

**Milestone:** A repeatable operating routine is in place, with improvements guided by real customer and business needs.

For implementation details and the project-specific working rules, see [AGENTS.md](AGENTS.md).

## Development checks

There is currently no automated test suite or build system. After changing the storefront, open it in a browser and check the relevant customer journey at desktop and mobile widths. For production features, test the complete flow against the real connected services in a safe staging environment before launch.

## Safety and business decisions

- Do not put passwords, API keys, payment credentials, or other secrets in frontend code.
- Ask before installing dependencies, adding backend services, or integrating payments.
- Verify current provider availability, costs, and applicable requirements when making those decisions; do not claim legal or payment readiness without evidence.
- A browser-local cart or frontend-only interaction is a prototype, not an order system.
- Do not claim the website is ready for real orders until checkout, stock, payment, fulfilment, customer support, and recovery workflows have been implemented and tested.
- Do not commit or push changes unless the owner asks.

---

**AAVIRA — Elegance, Every Day.**
