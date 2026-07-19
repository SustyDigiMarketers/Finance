# Changelog

All notable changes to the **TaxShield Advisors** corporate platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] - 2026-07-19
### Added
- **Production-Grade Security Hardening:** Integrated global secure response headers (HSTS, Content Security Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) in the full-stack server (`server.ts`).
- **HTTPS Enforcement Middleware:** Configured automatic HTTP-to-HTTPS secure routing in active production environments.
- **Client Web App Manifest Support:** Provisioned `/public/site.webmanifest` and optimized browser/mobile metadata including apple-mobile-web-app controls, theme colors, and meta boundaries.
- **Unified Brand Asset Suite:** Integrated an interactive, download-ready **Brand Guidelines & Living Assets Portal** at `/branding` mapping vector brandmarks, hex ranges, typography schemes, and SVG download actions.
- **Automated Diagnostics Pages:** Designed highly detailed corporate-styled `403 Access Denied`, `404 Not Found`, and `500 Server Timeout` mock diagnostic pages for server-state simulations.
- **Print Stylesheet System:** Designed print-ready styling rules (`@media print`) optimizing checklists, tax matrices, guides, and corporate documents for plain paper outputs (removing navigation tabs and embedding fully resolved links).

### Changed
- **Corporate Visual Anchor:** Replaced the casual social media image collage with a highly professional financial consultant consultation scene from Unsplash, elevating brand trust.

## [1.0.0] - 2026-07-19
### Added
- **Full SEO Infrastructure:** Included canonical URLs, meta descriptors, Open Graph protocols (title, description, locale, and site name for Facebook/LinkedIn), Twitter Cards, and dynamic SVG favicons in `index.html`.
- **Search Optimization Deliverables:** Created dynamic `/public/robots.txt` and `/public/sitemap.xml` referencing correct development URLs.
- **Corporate Branding Files:** Created enterprise `.editorconfig`, open-source `LICENSE`, `SECURITY.md`, and this `CHANGELOG.md`.

### Changed
- **Premium Footer Redesign:** Replaced the dark background with a corporate white footer (`bg-white` and `border-slate-200`) to perfectly blend with the light theme of the primary interface.
- **Branding Uniformity:** Confined the Instagram-inspired brand-gradient strictly to small interactive highlight vectors (such as icons, dynamic state tags, and hover indicators).
- **Forms & Inputs Quality:** Standardized input heights, placeholder states, rounded corners (`rounded-xl`), and integrated intuitive visual success/error boundaries based on the brand palette.
- **Refined Micro-Interactions:** Tuned hover-states, navigation transits, and card elevation animations to be fast, subtle, and compliant with premium visual criteria.

### Fixed
- **Linter & Build Pipeline Cleanliness:** Resolved an unimported `ChevronRight` component reference in `HomeView.tsx` to restore zero-warning builds.
- **Margin Clutter Removal:** Removed larping logs, terminal emulators, and offline/online mock status indicators.
