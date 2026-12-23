# 🌐 OurGlobalShop (`ourglobalshop.com`)
**Global Digital Business, Payment Setup & SaaS Solutions Marketplace**

OurGlobalShop is a full-stack digital solutions marketplace engineered with React, Tailwind CSS, Node.js/Express, and MongoDB. It features Paddle.com Merchant of Record compliance, multi-currency pricing, automated order fulfillment, and multi-layered security defenses.

---

## ✨ Key Features & Innovations

### 🎨 UI/UX & Conversion Engines
- **Adaptive Light & Midnight Dark Mode:** One-click theme switcher with frosted glassmorphism and spatial holographic card glows.
- **Native Mobile App Experience:** Sticky mobile bottom navigation bar (`Home`, `Services`, `Guides`, `Cart`, `Account`) and installable PWA (`manifest.json`).
- **Interactive Buyer Tools:**
  - **20% Custom Bundle Builder:** Combine any 2+ solutions for an instant 20% discount.
  - **30-Second Solution Finder Quiz:** Recommends the ideal package based on business goals and region.
  - **Interactive Savings & ROI Estimator:** Calculates monthly/annual savings and setup payback time.
  - **Side-by-Side Compare Modal:** Compares up to 3 solutions across pricing, ratings, delivery, and warranty.
  - **3-Step Visual Workflow & Smart Comparison:** Clear onboarding steps and manual vs. OurGlobalShop comparison table.
- **Command Palette (`Alt + K`) & Instant Autocomplete (`Ctrl + K`):** Keyboard-first navigation and live search suggestions.
- **SEO & Knowledge Hub (`GuidesPage`):** Built-in educational guides, JSON-LD rich snippets, `robots.txt`, and `sitemap.xml`.

### 💳 Global Payments & Fulfillment
- **Multi-Currency Display:** Real-time conversion across `USD`, `EUR`, `GBP`, `CAD`, and `AUD` with a 10-minute checkout rate lock.
- **Paddle.com Merchant of Record Integration:** Global Cards, Apple Pay, Google Pay, and PayPal checkout with full tax compliance.
- **Crypto (USDT TRC20) Checkout:** Anti-fraud duplicate `TxID` verification and one-click admin copy.
- **Buyer Dashboard & Loyalty System:**
  - **VIP Loyalty Tiers:** Automatic upgrades (`Verified Member` -> `Silver Partner` -> `Gold Enterprise VIP`) + 4-step Onboarding Checklist.
  - **Order Vault & 1-Click Re-Order:** Show/Hide credential toggle, in-app support tickets (`Report Issue`), 1-click re-ordering, and downloadable PDF invoices.
  - **Referral Wallet & Saved Payouts:** 10% referral commission (`$100` store credit unlock) and locked backup USDT wallet management with `Edit` toggle.

### 🛡️ Autonomous Security Architecture
- **Autonomous IP Quarantine & Anti-Burst Limiter:** Automatically blocks malicious scrapers (`GPTBot`, `CCBot`, `sqlmap`, `curl`) and abusive request bursts.
- **Device Fingerprint Binding & Anti-Replay Shield:** Ties sessions to browser fingerprints (`x-device-fp`) and rejects expired timestamps (`x-req-ts`).
- **Account & Transaction Protection:**
  - 5-attempt Brute-Force Login Lockout (15-minute cooldown), disposable email blocker, and invisible Honeypot anti-bot traps.
  - Server-side price verification and client-side cryptographic order integrity signatures.
  - Hardware Passkey Guard, Tab Privacy Blur, 30-minute inactivity auto-logout, GDPR data export (`.json`), and multi-device session revocation.

---

## 🛠️ Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS, Google OAuth (`@react-oauth/google`)
- **Backend:** Node.js, Express v5, MongoDB / Mongoose, JWT, Nodemailer, Helmet, HPP, Express Rate Limit

---

## 🚀 Local & Production Setup

### 1. Backend (`backend/.env`)
Configure `PORT`, `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `EMAIL_USER`, `EMAIL_PASS`, `GOOGLE_CLIENT_ID`, then run:
```bash
cd backend && npm install && npm run dev
```

### 2. Frontend (`frontend/.env`)
Configure `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_USDT_WALLET`, then run:
```bash
cd frontend && npm install && npm run dev
```
