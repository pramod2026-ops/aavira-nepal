# AAVIRA — Elegance, Every Day.

AAVIRA is an affordable premium women's fashion brand in development. This repository contains the first version of its storefront. The long-term goal is a reliable online shop that the owner can operate for real customers, from product updates and inventory through orders, fulfilment, and customer support.

> **Current status:** This is a frontend prototype built with HTML, CSS, and vanilla JavaScript. Its shopping bag is saved only in the current browser. There is no database or backend, and checkout, payments, inventory management, customer accounts, newsletter delivery, and order fulfilment are not connected. It is not ready to accept real orders.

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

The current interactions demonstrate the intended experience. They do not create real orders or send customer information to AAVIRA.

## Technology and approved architecture

- HTML5
- CSS3
- Vanilla JavaScript
This project intentionally stays with plain HTML, CSS, and vanilla JavaScript while the developer learns those technologies. There are no frameworks, package dependencies, database connections, or backend services in this branch. Any future commerce architecture is a separate decision for a later stage.

## Project structure

```text
aavira-nepal/
├── index.html       # Storefront markup and content
├── style.css        # Brand styles and responsive layouts
├── script.js        # Frontend interactions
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

No package installation or build step is required. Google Fonts and product photography currently load from external URLs, so those assets need an internet connection.

## Development history and current state

- **2026-11-28:** The repository history records the initial project, the storefront build, browser-local bag/search interactions, and project roadmap documentation.
- **2026-11-29:** The storefront gained category filtering, product sorting, filter feedback/empty states, and focus styling.
- **2026-12-06:** A learning branch was created to keep this project frontend-only. The Supabase browser scaffold and unapplied migration were removed from this branch; no backend is configured.

### Suggested next frontend steps

1. Confirm real product names, descriptions, sizes, colors, materials, prices, stock, and photography rights before presenting the catalogue as an actual offer.
2. Add a product detail view and size guidance using only confirmed information.
3. Improve keyboard and mobile accessibility for the menu, search dialog, bag dialog, and form feedback.
4. Practice organizing product information and rendering it with vanilla JavaScript while keeping HTML, CSS, and JavaScript understandable.

These steps improve the prototype. They do not add real stock management or order processing.

## Roadmap to a real clothing business

The work is planned in stages. The stages help keep the storefront useful while ensuring that real orders are not accepted before the business and operations are ready.

### Stage 1 — Define the business and customer offer

Confirm the first sales market, currency, dispatch location, delivery areas, launch budget, initial collection, product details, pricing, sizes, stock, customer support, shipping, and return approach. Avoid inventing product or policy information.

**Milestone:** The first catalogue and customer offer are specific enough to implement accurately.

### Stage 2 — Build and review the storefront

Improve product browsing, product detail pages, size and color selection, size guidance, search, mobile layouts, accessibility, and properly licensed product photography. Test realistic journeys on phones and desktop browsers.

**Milestone:** A customer can understand each product, price, available option, and next action before buying.

### Stage 3 — Learn and decide on commerce architecture later

Keep building the current storefront with HTML, CSS, and vanilla JavaScript while learning. When the business is ready to accept orders, compare hosted commerce platforms with custom options using confirmed markets, provider availability, cost, workload, and the owner's needs. Do not add a backend or framework in this learning stage.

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
