# 🌐 OurGlobalShop (`ourglobalshop.com`) — Production MERN Platform

**OurGlobalShop** is a full-stack, security-hardened MERN e-commerce and digital solutions platform built for global entrepreneurs, freelancers, and digital agencies. It provides international payment gateway setup blueprints, multi-currency merchant onboarding kits, cloud tools, and digital consulting services.

---

## 🛠️ Tech Stack & Infrastructure
- **Frontend:** React 18, Vite, Tailwind CSS, React Context API (`StoreContext`), Google OAuth (`@react-oauth/google`), Paddle Checkout Overlay (`@paddle/paddle-js`), Cloudinary Image Upload.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT Authentication, BcryptJS, Nodemailer (Gmail SMTP).
- **Cyber Security Shield (`backend/middleware/securityShield.js`):**
  - `Helmet` (HTTP Security Headers, XSS & Clickjacking protection)
  - `Express Rate Limit` (Global DDoS protection: 200 req/15m; Auth/OTP Brute-Force lock: 15 req/15m)
  - `Express Mongo Sanitize` (NoSQL Injection prevention)
  - `HPP` (HTTP Parameter Pollution prevention)
  - `Strict CORS` (Only allows `https://ourglobalshop.com`, `https://ourglobalshop.com`, Vercel previews, and localhost)
  - `50KB JSON Payload Limit` (Prevents large payload flooding)

---

## 🔐 Environment Variables Setup (Exact Project Keys)

### 1. Backend Environment (`backend/.env`)
Create a `.env` file inside the `backend/` folder with these exact keys:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
compressors=zlib
JWT_SECRET=your_super_strong_random_jwt_secret
ADMIN_EMAIL=admin@ourglobalshop.com
ADMIN_PASSWORD=your_strong_admin_password
EMAIL_USER=support@ourglobalshop.com
EMAIL_PASS=your_gmail_16_digit_app_password
GOOGLE_CLIENT_ID=your_google_oauth_client_https://googleusercontent.com
PADDLE_API_KEY=your_paddle_server_api_key
PADDLE_PRODUCT_ID=pro_your_paddle_product_id
PADDLE_ENV=production
```

### 2. Frontend Environment (`frontend/.env`)
Create a `.env` file inside the `frontend/` folder with these exact keys:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_https://googleusercontent.com
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_upload_preset
VITE_PADDLE_CLIENT_TOKEN=live_your_paddle_client_token
VITE_PADDLE_ENV=production
VITE_USDT_WALLET=your_usdt_trc20_or_bep20_wallet_address
```
*(Note: When deploying to Vercel, set `VITE_API_URL` to your live Render backend URL ending with `/api`, e.g., `https://onrender.com`).*

---

## ✨ Core Features & Business Logic
1. **Multi-Currency Display Switcher:** Live conversion across `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, and `AUD (A$)` in Navbar, Product Cards, Product Details, Cart Drawer, and Buyer Dashboard.
2. **Tiered Bulk Discounts & Live Stock:** Auto-applies **10% OFF** on 3+ units and **15% OFF** on 5+ units.
3. **Zero-Second Auto-Delivery Stock Vault (`autoStockPool`):**
   - Admin pre-loads account credentials/blueprints line-by-line in the product editor.
   - **Strict Payment Rule:** Auto-delivery triggers **ONLY** when payment is verified via **Card/PayPal (`paddle`)** or **`wallet_credit`**. Crypto orders never auto-deliver; they stay in `Verifying Crypto TxID` until Admin verifies the `TxID` manually.
4. **Dual Global Payment Methods (No COD):**
   - **Global Cards, Apple Pay & PayPal** (via Paddle Merchant of Record).
   - **Crypto (USDT TRC20 / BEP20)** with mandatory minimum 8-character `TxID / Hash` validation.
5. **Affiliate & Referral Wallet (`Refer & Earn 10%`):**
   - Captures `?ref=CODE` from URL automatically into `localStorage` and auto-fills Sign-Up (Email OTP & Google OAuth).
   - Credits **10% commission** upon order delivery. Reaching **$100.00** unlocks direct **Wallet Checkout** or **USDT Payout Request**.
6. **Zero-Friction Gmail Auto-Profile Sync:**
   - Google Sign-In automatically populates Name, Email, Avatar, Country, City/Address, and Zip Code.
7. **Full SEO & Paddle Compliance:**
   - Configured for `https://ourglobalshop.com` (`index.html` Schema.org JSON-LD, `robots.txt`, `sitemap.xml`, GDPR `CookieBanner`, Terms of Service, Privacy Policy, and 14-Day Refund Policy).

---

## 🤖 Strict Rules for Future AI Assistants
When modifying this repository in the future, follow these rules strictly:
1. **Keep Code Modular (< 150 lines per file):** Split large UI components into small sub-files so code never truncates during copy-paste.
2. **Maintain Paddle Compliance:** Never use prohibited terms (like "Buy Verified Bank/PayPal Accounts") on public-facing pages (`Hero`, `ProductGrid`, `LegalPolicyPage`). Always frame public offerings as **Digital Business Setup, Gateway Integration & Consulting Solutions**.
3. **Never Re-Add Cash on Delivery (COD):** Only **Paddle (Cards/PayPal)**, **Crypto (with mandatory TxID)**, and **Referral Wallet Credit ($100+)** are permitted.
4. **Compact Laptop/Desktop Layout:** Keep sidebars `sticky` (`w-56`) and maintain compact spacing so dashboards fit cleanly on laptop screens without overlapping the transparent floating `LiveChatWidget`.
5. **Preserve Page Refresh Persistence:** Keep URL hash syncing (`#details`, `#about`, `#buyer`, etc.) inside `useStoreManager.js`.
