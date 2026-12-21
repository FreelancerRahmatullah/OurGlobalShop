# 📘 OurGlobalShop (`ourglobalshop.com`) — Complete Client User & Admin Manual

Congratulations on launching **OurGlobalShop (`https://ourglobalshop.com`)**! This document is a complete guide explaining how your website works, how customers place orders, how you manage everything from the Admin Panel, and how to safely update your own credentials.

---

## 1. Key Platform Highlights
- **Official Domain:** `https://ourglobalshop.com`
- **Multi-Currency Support:** Customers can switch between `USD ($)`, `EUR (€)`, `GBP (£)`, `CAD (C$)`, and `AUD (A$)` from the top bar.
- **Payment Gateways:**
  - **Cards, Apple Pay & PayPal (Paddle):** Instant verified checkout.
  - **Crypto (USDT TRC20 / BEP20):** Zero gateway fee; requires customers to submit their **Transaction ID (TxID)** before placing an order.
  - **Referral Wallet ($100+):** Affiliates who earn $100+ in referral commissions can pay directly with their wallet balance.
- **Built-in Cyber Security:** Protected against DDoS attacks, brute-force password guessing, NoSQL injection, and unauthorized domain access.

---

## 2. How Customers Use Your Store (Buyer Experience)
1. **1-Click Sign-Up & Login:**
   - Buyers can sign up via **Email (with 6-digit Gmail OTP verification)** or **1-Click Google (Gmail) Sign-In**.
   - Google Sign-In automatically fills their profile photo, name, billing country, city, and zip code.
2. **Bulk Agency Deals:**
   - Buying **3+ packages** automatically applies a **10% discount**, and **5+ packages** applies a **15% discount**.
3. **Buyer Dashboard (`Account`):**
   - **Order History:** View order status and click **View Credentials** to copy delivered login/setup details.
   - **Billing & Invoices:** Download/print official PDF receipts.
   - **Refer & Earn (10%):** Every buyer gets a unique invite link (`https://ourglobalshop.com`). When someone signs up via their link and completes an order, the referrer earns **10% commission**. At **$100.00**, they can withdraw via **USDT** or spend it at checkout.

---

## 3. How to Manage Your Store (Admin Dashboard Guide)
Log in using your **Admin Email** and **Admin Password** to access the **Admin Workspace**:

1. **📊 Overview:** Monitor total revenue, total orders, registered buyers, and recent activity.
2. **📦 Products & ⚡ Auto-Delivery Stock Vault:**
   - Click **Products** to add new services or click **Edit** on any existing service.
   - **How Auto-Delivery Works:** Inside the **Auto-Delivery Stock Vault** box, paste your pre-ready credentials/blueprints **1 per line** (e.g., `Login: user@email.com | Pass: Pass123 | 2FA: XXXX`).
   - When a customer pays via **Card/PayPal**, the system automatically sends 1 line to the buyer in **0 seconds** and reduces your stock count by 1.
3. **🛒 Orders & Crypto TxID Verification:**
   - **Card/PayPal Orders:** Marked `Paid` (auto-delivered if stock is available in the vault).
   - **Crypto Orders:** Arrive with status `Verifying Crypto TxID` and a green **TxID Badge**. Click the badge to copy the `TxID`, verify the funds in your USDT wallet/Binance, and click **Open Delivery Form ➔** to dispatch the credentials.
4. **📩 Custom Requests & USDT Payouts:**
   - View custom setup requests and `$100+` referral USDT withdrawal requests submitted by buyers.
5. **⚙️ Store Settings (No Coding Needed):**
   - Change your **WhatsApp Number**, **Telegram Username**, **Support Email**, **USDT Receiving Wallet**, and **Top Announcement Banner** anytime directly from the Admin Panel.
6. **🎟️ Offer Coupons & 💬 Live Chats:**
   - Create custom discount codes and chat with customers (including screenshot attachments) in real time.

---

## 4. How to Update Your Private Keys & Passwords Safely
When taking over the project, update your private credentials inside your hosting dashboards (**Render** for Backend & **Vercel** for Frontend):

- **To Change Admin Login:** Update `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Render Environment Variables.
- **To Change Gmail OTP / Email Sender:** Update `EMAIL_USER` and `EMAIL_PASS` (16-digit Google App Password) in Render.
- **To Switch Paddle from Sandbox to Live:**
  1. Set `PADDLE_ENV=production`, `PADDLE_API_KEY`, and `PADDLE_PRODUCT_ID` in Render.
  2. Set `VITE_PADDLE_ENV=production` and `VITE_PADDLE_CLIENT_TOKEN` in Vercel.
- **To Update USDT Wallet:** Update `VITE_USDT_WALLET` in Vercel (and inside **Admin Panel → Store Settings**).
