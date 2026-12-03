# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Laravel 10, Bootstrap 5, MySQL, Blade templates, and Vite assets.

## Users

- Primary: digital-art buyers and collectors discovering and purchasing artwork for personal or commercial use.
- Artists: upload and offer digital artwork through the marketplace workflow.
- Administrators: manage artworks, artists, buyers, orders, payment review, and store settings.

## Product Purpose

Artivo is a digital artwork marketplace where artists and collectors can buy and sell downloadable digital art. Buyers browse and filter artwork, manage carts and wishlists, complete QR-code-based payment submissions, receive receipts, and download purchased files.

## Positioning

Artivo combines digital-art discovery and purchasing with an admin-managed catalog and receipt workflow. The meaningful mechanism is the protected-artwork-to-purchase flow: artwork is protected until purchase, then becomes downloadable for the buyer.

## Operating Context

The product serves a web storefront and a role-restricted admin panel. Buyers use marketplace, account, order, receipt, and download workflows. Admins review QR payments and manage catalog and customer operations. The project is intended to run locally with PHP, Composer, MySQL, and optional Node/Vite tooling.

## Capabilities and Constraints

- Storefront browsing supports search, category and genre filters, sorting, artwork details, artists, wishlist, cart, and checkout.
- Accounts support registration, login, Google sign-in, password reset, profile settings, and buyer/artist/admin roles.
- QR payment submissions require a reference number, mobile number, and receipt-image upload.
- Admins confirm or reject payments and manage order statuses.
- Paid orders receive receipts and optional email delivery; unpaid orders may be automatically cancelled.
- Purchased images are watermarked or protected until purchase and become downloadable afterward.
- This is a course project with a database-backed Laravel implementation.

## Brand Commitments

- Product name: Artivo.
- Existing visual palette: charcoal, orange, and yellow.

## Evidence on Hand

- Product and setup description: `README.md`
- Storefront routes and buyer workflows: `routes/web.php`
- Blade storefront, account, and admin views: `resources/views/`
- Database-backed models and controllers: `app/Models/` and `app/Http/Controllers/`
- Migration and seed data: `database/migrations/` and `database/seeders/`
- Static assets and incumbent styles: `public/css/`, `public/js/`, `public/images/`, and `resources/css/`

No external customer testimonials, validated market claims, or production sales benchmarks were confirmed.

## Product Principles

1. Protect artwork before purchase and make downloads available only after payment is complete.
2. Keep catalog discovery, cart, checkout, receipt, and account workflows understandable from the buyer's perspective.
3. Give administrators clear tools to manage artwork, users, orders, settings, and payment review.
4. Preserve real course-project scope and do not invent production status or claims.

## Accessibility & Inclusion

No product-specific accessibility standard or additional inclusion requirement was established beyond baseline web usability.
