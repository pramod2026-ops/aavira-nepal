# AAVIRA — Project Instructions for Codex

## 1. Project Overview

AAVIRA is a women's fashion ecommerce brand.

Brand tagline: Elegance, Every Day.

Target audience: Modern women aged 20–35.

Brand positioning: Affordable premium fashion.

Design direction: Editorial, elegant, minimal, modern, and mobile-first.

## 2. Current Technology

This project currently uses:

- HTML5
- CSS3
- Vanilla JavaScript

Do not introduce React, Next.js, TypeScript, Node.js, or other frameworks yet.

We are developing and learning the frontend using HTML, CSS, and JavaScript first.

## 3. Brand Design Guidelines

Follow the existing AAVIRA visual identity.

Brand colors:

- Ivory: #F1EAE0
- Deep Espresso: #29251F
- Warm Taupe: #A68B70
- Muted Champagne: #B49A67

Typography:

- Headings: Playfair Display
- Body: DM Sans

Keep the design elegant, consistent, accessible, and visually balanced.

Do not change the brand identity or color palette without asking first.

## 4. Development Rules

- Inspect existing files before making changes.
- Understand the existing code before modifying it.
- Preserve existing functionality.
- Write clean, readable, maintainable code.
- Use semantic HTML.
- Use responsive CSS.
- Use modern vanilla JavaScript.
- Use meaningful variable and function names.
- Avoid unnecessary code duplication.
- Avoid unnecessary dependencies.
- Do not introduce frameworks without explicit approval.
- Do not create unnecessary files.
- Do not replace working code just to rewrite it in a different style.

## 5. Learning Rules

The developer is learning HTML, CSS, JavaScript, and agentic coding.

When completing a task:

1. Explain what you discovered in the existing code.
2. Explain your proposed approach before significant changes.
3. Make focused changes rather than rewriting everything.
4. Explain important code changes in beginner-friendly language.
5. Explain why the solution works.
6. Mention any concepts the developer should learn.
7. Identify possible mistakes or limitations.
8. Suggest how the developer can test the changes.

Do not hide important implementation decisions.

Do not assume the developer understands advanced JavaScript concepts.

## 6. Working Boundaries

- Work only on the task requested.
- Do not redesign unrelated sections.
- Do not delete files without permission.
- Do not rename project files or folders without permission.
- Do not change existing HTML class names or IDs without checking their usage.
- Ask before installing dependencies.
- Ask before adding backend services or payment integrations.
- Never put API keys, passwords, or secrets in frontend code.
- Never claim a feature works unless it has been tested appropriately.

## 7. Code Quality

For HTML:

- Use semantic elements.
- Maintain accessible labels and alternative text.
- Keep markup organized.

For CSS:

- Reuse existing CSS variables.
- Avoid unnecessary !important declarations.
- Maintain responsive layouts.
- Preserve the existing design system.

For JavaScript:

- Prefer const and let.
- Avoid unnecessary global variables.
- Handle missing DOM elements safely.
- Use event listeners appropriately.
- Keep functions focused and understandable.
- Handle errors and invalid input.

## 8. Before Finishing a Task

Always:

- Summarize files changed.
- Explain what changed and why.
- Report commands or checks performed.
- Report any checks that could not be performed.
- Mention remaining issues.
- Provide manual browser-testing steps.

Do not commit or push to GitHub unless explicitly requested.

## 9. Primary Goal

Help build AAVIRA into a polished, reliable, accessible fashion ecommerce business that the owner can operate for real customers. Help the developer understand the code and become confident working with AI coding agents throughout the process.

## 10. Real Business Roadmap

This repository is currently a static frontend prototype with a configured Supabase development client scaffold. The initial database/RLS migration is prepared locally but has not been applied to the hosted project. The owner's goal is to turn AAVIRA into a real clothing business website, not to stop at a visual demo. Treat this roadmap as the staged direction for future work. Keep progress incremental, explain decisions in beginner-friendly language, and do not claim the store is ready to accept real orders until the launch requirements below have been addressed.

The stages are a guide, not permission to select providers or make business decisions on the owner's behalf. Continue with independent frontend work when business details are unknown. Before a decision depends on them, establish the sales market, dispatch location, delivery coverage, payment methods, budget, and the owner's preference for a hosted commerce platform versus custom software. Research current provider availability, prices, and applicable requirements when those decisions are being made. Do not assume Nepal or another market solely from the repository name.

### Stage 1 — Define the business and the customer offer

- Confirm the initial sales market, currency, delivery areas, dispatch location, and target launch scope.
- Define the first collection, products, sizes, colors, materials, prices, product availability, and photography needs.
- Prepare accurate size guidance, care details, shipping estimates, return/exchange terms, and customer support details.
- Decide how inventory, packaging, fulfilment, returns, and customer questions will be handled in day-to-day operations.
- Keep policies and product claims truthful and consistent with the actual business.

**Ready to move on when:** the first catalogue and the customer-facing offer are clear enough to implement without inventing business facts.

### Stage 2 — Build and review the storefront experience

- Continue learning and building the current frontend with HTML, CSS, and vanilla JavaScript.
- Refine mobile and desktop layouts, navigation, category browsing, search, product cards, product detail views, size/color selection, and a useful size guide.
- Use consistent, properly licensed product photography; add descriptive image alternatives and optimize image sizes.
- Make forms, dialogs, cart controls, validation, focus states, keyboard use, and error/empty states accessible and understandable.
- Test realistic shopping journeys on phones and desktop browsers; preserve the AAVIRA palette and typography.

**Ready to move on when:** customers can browse a representative catalogue and understand each product, price, size, stock status, and next action.

### Stage 3 — Choose the commerce architecture

- **Approved:** preserve the current HTML/CSS/vanilla JavaScript storefront and use Supabase PostgreSQL, Auth, Storage, and Edge Functions for backend capabilities.
- Do not introduce React, Next.js, Express, or another framework/backend without separate approval. The current Supabase SDK uses a pinned CDN script and does not require an npm build process.
- Do not ask the owner to re-approve the already selected Supabase architecture. Explain costs and tradeoffs and ask before adding other paid services, frameworks, or providers.
- Keep development and production Supabase projects/configuration separate. Never place secret/service-role keys, database passwords, or payment credentials in browser code.
- The configured development project has not yet had the prepared migration applied; verify live schema and RLS status rather than assuming the local SQL is active.

**Ready to move on when:** the owner has approved an architecture and understands its expected cost, provider dependencies, maintenance needs, and limitations.

### Stage 4 — Implement catalogue, inventory, and administration

- Create a reliable product catalogue with product variants (such as size and color), prices, images, descriptions, and availability.
- Provide a safe way for the owner to update products and stock without editing source files, using the selected commerce platform or a properly protected admin system.
- Keep stock accurate during concurrent orders and prevent unavailable variants from being purchased.
- Support search, categories, filters, sorting, and product pages based on real catalogue data rather than duplicated hard-coded content.
- Protect administrative functions with appropriate authentication and access controls.

**Ready to move on when:** catalogue and inventory updates work through the chosen operating workflow and have been checked against actual products and variants.

### Stage 5 — Implement checkout, payment, and fulfilment

- Connect checkout only after the owner approves a payment provider that supports the confirmed business location and customer markets.
- Use provider-hosted checkout or secure tokenized payment handling. Never store raw card data or expose secret keys in frontend code.
- Calculate and clearly display item totals, delivery charges, discounts, and any applicable taxes/fees before payment, according to verified business rules.
- Handle successful, failed, cancelled, delayed, duplicated, and refunded payment states safely; verify payment status on the trusted server/platform before treating an order as paid.
- Create order confirmations, customer notifications, fulfilment statuses, shipping/tracking details, cancellation, return, and refund workflows.
- Make delivery coverage, fees, estimates, and return terms visible before the customer places an order.

**Ready to move on when:** test orders can complete end to end, inventory and order records stay consistent, and failure/refund cases have been exercised without using live customer payments.

### Stage 6 — Prepare for launch and verify operations

- Use separate development/staging and production environments where the chosen platform supports them.
- Configure the business domain, HTTPS, backups, access permissions, secure secrets, error monitoring, and a rollback or recovery process.
- Verify responsive behavior, accessibility, page speed, image loading, search, product variants, cart, checkout, email notifications, and order administration.
- Test out-of-stock behavior, invalid addresses, failed and cancelled payments, duplicate submissions, refunds, returns, and customer support workflows.
- Publish accurate contact, privacy, terms, shipping, and returns information based on the confirmed markets and current requirements. Research authoritative current sources and obtain qualified advice where needed; do not invent legal compliance claims.
- Confirm analytics and marketing tools respect the owner's privacy choices and applicable consent requirements.
- Start with a controlled launch and a manageable catalogue. Monitor orders, fulfilment, customer questions, errors, and stock daily during the initial period.

**Ready to launch when:** the owner can reliably receive, fulfil, support, refund, and reconcile real orders, and all critical customer journeys have been tested in the production configuration.

### Stage 7 — Operate, learn, and improve

- Review sales, product performance, stock issues, delivery times, returns, support questions, and site errors regularly.
- Improve product photography, sizing guidance, search, merchandising, accessibility, and mobile usability using customer feedback and observed behavior.
- Keep software, platform settings, dependencies, backups, access controls, and business policies maintained.
- Add loyalty programs, campaigns, personalization, or other advanced features only when they solve a demonstrated business need and can be supported operationally.

Production checkout, accounts, email marketing, payments, inventory, and order management must never be described as working until each feature is connected to its real service and tested appropriately. A frontend-only interaction or browser-local cart is a prototype, not an order system.

## 11. Development history and current implementation state

- **2026-11-28:** Git history records the initial project, storefront build, browser-local bag/search interactions, and production roadmap documentation.
- **2026-11-29:** The storefront received category filtering, product sorting, empty/result messaging, and focus styling. A Supabase browser client/config scaffold was added and configured for the development project. Headless-browser verification confirmed SDK loading and client initialization.
- **2026-11-29:** An initial schema/RLS migration was prepared at `supabase/migrations/20261129000000_initial_store_schema.sql`. It has not been applied to the hosted Supabase project. No active database tables, RLS policies, Auth setup, Storage bucket, or Edge Function has been verified.

The existing README contains the project structure and the current ordered implementation plan. Keep it aligned with the actual hosted state whenever work advances; a local migration file is not evidence that it has been deployed.

## 12. Next implementation direction

Proceed in dependency order:

1. Review and apply the initial migration to the development Supabase project through an authorized workflow. Create the owner Auth user and add only that user to the admin allow-list; test that anonymous users can read published catalogue data but cannot access inventory or customer/order records.
2. Confirm and enter real product details, variants, NPR prices, stock, and properly licensed images. Configure Storage and its access policies before using it for uploads.
3. Connect catalogue reads and product detail/variant selection to Supabase using the existing vanilla frontend. Treat all browser values as untrusted.
4. Implement administrator sign-in and protected catalogue, inventory, and order management.
5. Implement guest order creation in an Edge Function with server-side price/stock validation and atomic stock handling. Begin with COD and manually verified payments.
6. Add customer notifications and manual courier/tracking records; integrate payment/courier providers only after approval, merchant onboarding, and test credentials.
7. Test security, order success/failure, inventory, fulfilment, return/refund handling, responsive behavior, backups, and production deployment before accepting live orders.

Do not put the Supabase secret/service-role key in frontend files. Do not allow anonymous direct inserts into orders. Edge Functions must validate every order and verify gateway payments server-side before marking an order paid.
