# TaxShield Advisors - CA & Corporate Compliance Platform
### Version 1.2.0 — Production Deployment Ready

TaxShield Advisors is a premium, enterprise-grade, responsive digital platform engineered for certified Chartered Accountant and corporate consulting firms. It pairs interactive tools, financial planning estimators, a secure appointment and document reservation gateway, and a compliance timeline calendar with a pristine, high-contrast corporate design.

---

## 📑 Table of Contents
1. [Key Features](#-key-features)
2. [Tech Stack & Dependencies](#-tech-stack--dependencies)
3. [Environment Configuration](#-environment-configuration)
4. [Local Setup Instructions](#-local-setup-instructions)
5. [Deployment Guide](#-deployment-guide)
6. [Security & Compliance Protocol](#🛡️-security--compliance-protocol)
7. [Backup & Restore Procedures](#-backup--restore-procedures)
8. [Changelog](#-changelog)

---

## 🌟 Key Features

### 1. Dynamic Tax Savings & Estimators
* **Income Tax Calculator:** Compares the Old vs. New Indian tax regimes with live, reactive calculations (including standard deduction and slab-wise breakdowns).
* **GST Invoice Generator:** Computes CGST, SGST, IGST, and net totals instantly based on custom billing amounts and standard HSN tax brackets (5%, 12%, 18%, 28%).
* **LLP vs. Pvt Ltd Decision Engine:** Tailored recommendations to guide company incorporations based on projected capital, liability limits, and growth targets.

### 2. Active Compliance & Deadlines Calendar
* Interactive tracker mapping regulatory deadlines for GSTR-1, GSTR-3B, Income Tax Returns (ITR), TDS filings, and corporate annual returns.
* Live countdowns, color-coded urgency indicators, and automatic filtering.

### 3. Secure Booking & Partner Consultation
* Seamless reservation system for high-priority legal sessions and virtual CFO retainers.
* Standardized drag-and-drop secure client document uploader supporting PDF, Excel, and images for audit reconciliation.
* Simulated real-time payment gateway ledger.

### 4. Fully Responsive, Premium White Corporate Layout
* Pristine UI featuring modern typography, elegant micro-animations, consistent layouts, and standard form validation states.
* Redesigned white corporate footer matching professional standards.

---

## 💻 Tech Stack & Dependencies

The platform is designed as a secure, fast, full-stack application (Express + Vite) leveraging React and Tailwind CSS.

### Third-Party Dependency List
* **Framework & Core:** `react` (^19.0.1), `react-dom` (^19.0.1)
* **Backend Runtime:** `express` (^4.21.2) for API proxy routing and serving static files.
* **Styling & Theme:** `tailwindcss` (^4.1.14), `@tailwindcss/vite`
* **Animations:** `motion` (^12.23.24)
* **Vector Icons:** `lucide-react` (^0.546.0)
* **API clients:** `@google/genai` (^2.4.0) for server-side Gemini integration.
* **Dev Tooling:** `esbuild` (bundling), `tsx` (TypeScript executing), `typescript` (type safety).

---

## 🔑 Environment Configuration

Declare and configure the following variables in your local environment. An example `.env.example` is present at the project root:

```env
# GEMINI_API_KEY: Required for Gemini AI API calls.
# Keep this secret server-side. Do not prefix with VITE_.
GEMINI_API_KEY="your_gemini_api_key_here"

# APP_URL: The URL where this applet is hosted (e.g. on Cloud Run).
APP_URL="https://your-domain.com"
```

---

## 🚀 Local Setup Instructions

Ensure you have **Node.js 18+** installed on your workstation.

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env` and enter your valid credentials:
```bash
cp .env.example .env
```

### Step 3: Run the Development Server
This boots up the local server using `tsx` on port `3000`.
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4: Verify with Linter
```bash
npm run lint
```

---

## 🚢 Deployment Guide

### Build Phase
To compile both the React client bundle and the Express server for production, execute:
```bash
npm run build
```
This script handles:
1. **Client Bundling:** Compiles Vite assets, optimized and minimized into `/dist`.
2. **Server Bundling:** Bundles `server.ts` into a self-contained CommonJS `dist/server.cjs` with `esbuild`.

### Running in Production
```bash
npm start
```
This runs the lightweight, high-performance bundled code on port `3000`.

---

## 🛡️ Security & Compliance Protocol

Version 1.2.0 introduces production-hardened configurations to guarantee secure delivery and client trust:

### 1. Secure HTTP Headers Configuration
The Express middleware injects highly protective metadata parameters onto all outgoing requests:
* **HTTP Strict Transport Security (HSTS):** Enforces exclusive TLS/SSL connection routing for 365 days (`max-age=31536000; includeSubDomains; preload`).
* **Content Security Policy (CSP):** Minimizes Cross-Site Scripting (XSS) risks while permitting verified fonts, secure inline execution required by Vite, and licensed Unsplash imagery.
* **X-Content-Type-Options:** Disables dynamic MIME-type sniffing (`nosniff`).
* **Referrer Policy:** Guarantees standard originating privacy (`strict-origin-when-cross-origin`).
* **Permissions Policy:** Restricts hardware device vectors (microphone, camera, geolocation) to mitigate sandbox side-channels.

### 2. HTTPS Redirection Middleware
In live production environments, any inbound unencrypted `http://` traffic is automatically redirected to its secure `https://` equivalent via client header proxy inspection.

---

## 💾 Backup & Restore Procedures

Because the platform operates in a secure client environment, standard operational safety guidelines should be followed.

### Codebase Backups
* Maintain all source code within a secure private Git repository (such as GitHub, GitLab, or Google Cloud Source Repositories).
* Track active releases using semantic tags (e.g., `git tag -a v1.0.0 -m "Release Version 1.0.0"`).

### Client Data & Document Vault Backup
If this application is scaled with cloud-hosted storage (such as Firebase Firestore and Cloud Storage):
1. **Firestore Backups:** Configure daily automatic export of document collections via Google Cloud Storage buckets.
2. **Document Uploads:** Implement lifecycle rules on your bucket to automatically archive client tax documents to coldline/nearline storage after statutory audit periods (e.g., 8 years under Indian Income Tax Act section 149).

---

## 📜 Changelog

### v1.0.0 — Production Ready (2026-07-19)
* **Footer Redesign (Highest Priority):** Replaced the dark footer with a clean, light, corporate white footer. Standardized text colors, border styles, and spacing. Limited the brand gradient to precise interactive accent items.
* **Micro-Interactions & Form Validation:** Refined transition curves across navigation tabs, service grids, input focus rings, and action buttons. Added error-state checking for Enquiry forms.
* **SEO & Metadata Optimization:** Integrated canonical URL tags, meta description details, Open Graph tags (Facebook/LinkedIn), and Twitter card support into `index.html`.
* **Standardized Brand System:** Unified border radius configurations (`rounded-xl` and `rounded-2xl`), responsive margins, and premium high-contrast shadows.
* **Visual Audit Pass:** Eliminated unrequested telemetry statistics, mock status bars, and logging statements to achieve a high-density, authoritative look.
