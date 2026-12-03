# Aeris (`@madamematcha`) — Digital Premium Apps Store

Static landing page & interactive price list for **Aeris (`@madamematcha`)**, a digital storefront offering daily, monthly, and yearly premium app subscriptions with instant WhatsApp order formatting.

## Features

- **Interactive Price List (12 Products):** Dynamic product catalog covering Streaming & Drama (`Netflix`, `Disney+`, `Vidio Platinum`, `Viu Prem`, `iQIYI`, `WeTV`, `Prime Video`, `Loklok`, `HBO`) and Editing & Desain (`Canva Prem`, `Picsart`, `CapCut`).
- **Dynamic Variant & Duration Selector:** Switch between Sharing/Private account plans and durations directly on each card with instant price updates.
- **Full Variant Modal:** View all available tiers and durations per product in an accessible dialog (`role="dialog"`, `aria-modal="true"`, backdrop and `Escape` key dismissal).
- **Category Filtering:** Filter products by `Semua (12)`, `Streaming & Drama`, or `Editing & Desain`.
- **WhatsApp Order Formatter:** Generates pre-filled, URL-encoded `https://wa.me/...` checkout links containing the selected app, account type, duration, and estimated price.
- **Responsive Mobile Drawer:** Accessible mobile navigation toggle with `aria-expanded` state management.

## Design System — Strawberry Matcha Palette

| Token | Hex | Role |
| --- | --- | --- |
| `blush-pink` | `#F7C6CF` | Dominant hero & section surface |
| `blush-pink-soft` | `#FFECEE` | Soft tint badges & subtle accents |
| `blush-border` | `#EABAC3` | Card & control borders |
| `rose-pink` | `#D56B7A` | Primary CTA buttons & active tabs |
| `rose-pink-text` | `#9D3F4E` | High-contrast accent text & prices |
| `rose-ink` | `#2E131A` | Foreground text on rose/olive pills |
| `warm-cream` | `#FFF6EE` | Primary page & card surface |
| `warm-cream-dim` | `#F8EFE7` | Recessed variant cards & tab rails |
| `deep-moss` | `#575527` | Primary body text & footer background |
| `moss-muted` | `#626031` | Secondary descriptive copy |
| `olive-green` | `#838F58` | Status badges & step indicators |
| `olive-soft` | `#DCE9AA` | Soft highlight icon containers |

Typography uses **Plus Jakarta Sans** (`display`, `headline`, `title`, `body`, `label` scale) paired with **Material Symbols Outlined** icons.

## Security Hardening

- **Strict Content Security Policy (CSP):** Enforced via `vercel.json` with `default-src 'self'`, `script-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, and `form-action 'self'` — zero `'unsafe-inline'` or `'unsafe-eval'`.
- **Zero Runtime Script Evaluation:** Removed Tailwind Play CDN and inline `<script>` / `<style>` blocks; all styles are precompiled into static [`styles.css`](./styles.css) and client logic lives in [`app.js`](./app.js) (`defer`).
- **XSS-Safe DOM Rendering:** Replaced all `innerHTML` string interpolation with `document.createElement`, `textContent`, `dataset`, and `replaceChildren()`.
- **Immutable Pricing Data:** `PRODUCTS` configuration is recursively frozen with `Object.freeze()` (`deepFreeze`) and guarded with own-property checks.
- **Safe External Navigation:** All `https://wa.me/...` and external links encode query parameters with `encodeURIComponent()` and enforce `rel="noopener noreferrer"`.
- **HTTP Security Headers (`vercel.json`):**
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `Content-Security-Policy` (strict policy above)

## Project Structure

```text
.
├── index.html    # Semantic static HTML markup
├── styles.css    # Precompiled static Tailwind CSS + design tokens
├── app.js        # Deferred, CSP-compliant client logic (XSS-safe DOM APIs)
├── vercel.json   # Production HTTP security headers
├── .gitignore    # Git ignore rules
└── README.md     # Project documentation
```

## Deployment

Zero build step required — deploy directly as a static site to Vercel or preview locally with any static HTTP server:

```bash
npx serve .
```
