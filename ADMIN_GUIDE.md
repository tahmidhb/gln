# GLN Website Admin Panel - Operations & Customization Guide

Welcome to the **GLN (Glow Like Nothing)** Admin Console. This manual is designed for non-technical administrators to help you manage orders, update banners, modify catalogue products, set discounts, create promo codes, and view skin analyzer results without writing any code.

---

## Table of Contents
1. [How to Access the Admin Panel](#1-how-to-access-the-admin-panel)
2. [Saving Your Changes (Crucial Step)](#2-saving-your-changes-crucial-step)
3. [Operations Dashboard & Live Orders](#3-operations-dashboard--live-orders)
4. [Banners Customizer](#4-banners-customizer)
5. [Catalogue, Stock & Dynamic Discounts](#5-catalogue-stock--dynamic-discounts)
6. [Promo Codes (Checkout Coupons)](#6-promo-codes-checkout-coupons)
7. [AI Skin Lab Research Gallery](#7-ai-skin-lab-research-gallery)
8. [Publishing Your Edits to the Internet](#8-publishing-your-edits-to-the-internet)

---

## 1. How to Access the Admin Panel
1. Open your internet browser and navigate to your website homepage.
2. In the browser address bar, add `/admin` to the end of your website link (e.g., `http://localhost:3000/admin` when testing locally, or `https://yourdomain.com/admin` in production).
3. Alternatively, click the **Operations Admin System** link in the website footer.
4. To return to the homepage at any time, click the **Back Arrow** (`←`) at the top-left of the admin panel navigation.

---

## 2. Saving Your Changes (Crucial Step)
The admin panel is built with an **Auto-Save Protection Buffer**. 
- Whenever you upload a product photo, change a price, edit banner text, or create a promo code, the edits are saved in your browser's temporary memory.
- To permanently save your changes into the website database files, you **MUST click the gold "Save Changes" button** located in the top-right corner of the navigation bar.
- Once saved, a confirmation badge will say: **Code & Database Synced!**

---

## 3. Operations Dashboard & Live Orders
This tab provides a high-level view of your business health and lets you manage incoming orders.

### Business Metrics
- **Net Revenue:** Total sales billings (excluding returned items).
- **Net Orders:** Successful transaction counts.
- **Average Order Value (AOV):** The average amount spent by customers per order.
- **RTO Return Rate:** The percentage of orders returned by couriers. Keep this as low as possible!
- **Repeat Rate:** Percentage of recurring customers.

### Live Transactions Table
1. **Status Dropdown:** Change order pipeline status:
   - `Pending` (Default state for incoming checkouts).
   - `Confirmed` (Verify payment statements on bKash/Nagad first, then change status to Confirmed to trigger packaging).
   - `Shipped` (Change to Shipped after handing packages over to Steadfast or Pathao couriers).
   - `Delivered` (Order successfully delivered and paid).
   - `Returned` (Customer rejected package or delivery failed).
2. **Search & Filter:** Find orders instantly by searching customer names, ID, or phone numbers. Filter orders by status using the selector.

---

## 4. Banners Customizer
You can dynamically alter the main sliding hero banners displayed at the top of your homepage.

- **Changing Banner Images:** Under each banner section, click **Choose File** (or drag a landscape JPG/PNG photo) to upload a new background.
- **Text Customization:**
  - *Badge Tag Label:* The gold subtitle text above the heading.
  - *Slide Headline:* The main title text (uses Playfair Display font). Use `\n` to insert a line break.
  - *Description / Subtext:* Paragraph introducing your specials.
  - *Button Call-to-Action:* Text on the click button (e.g., "Shop Now").

---

## 5. Catalogue, Stock & Dynamic Discounts
This tab acts as your inventory control system.

### Inventory Control
- **Stock (Units):** Type the number of items available. If set to `3` or less, a high-priority **Sourcing Alert** appears in your operations dashboard.
- **Cost Price (৳):** Your sourcing cost, used internally to calculate net revenue margins.
- **Retail Price (৳):** Regular selling price.

### Setting Product-Specific Discounts
1. Find the product card in this tab.
2. In the **Product Discount** input field, enter a percentage off (e.g., type `15` for 15% OFF).
3. The panel will automatically show the resulting discounted sale price.
4. On the live website, the product card will automatically show:
   - A red `-15% OFF` badge.
   - The original price crossed out (e.g., ~~৳1,500~~).
   - The discounted sale price highlighted in bold red (e.g., **৳1,275**).
   - During checkout, cart calculations will automatically apply this discount.

---

## 6. Promo Codes (Checkout Coupons)
Use this panel to issue store-wide discount coupons for your marketing campaigns.

### Creating a Promo Code
1. Type a name in the **Coupon Code** input (e.g., `EID2026`). It will auto-capitalize.
2. Enter the **Discount Percent** (e.g., enter `10` to apply a 10% discount to checkout subtotals).
3. Add a short **Description** so you remember who the code is for.
4. Click **Create Coupon**.

### Managing Coupons
- **Toggle Status:** Click the active status button (`Active` / `Disabled`) to enable or disable the coupon. Disabled coupons cannot be used during checkout.
- **Delete Coupons:** Click the **Trash Can** (`Trash2`) icon next to a code to remove it.

---

## 7. AI Skin Lab Research Gallery
Every time a customer uses the **AI Skin Analyzer** on the homepage, their face selfie, analysis scores, and contact information are saved here.

### Patient Record Details
- **Selfie Gallery:** Review the high-resolution close-up skin photo.
- **Analysis Metrics:** See calculated skin statistics for Hydration, Sebum levels, and dermal Redness.
- **Detected Concern:** The diagnosed condition (e.g., *Barrier Irritation*, *Dehydrated Flaking*, *Acne*).
- **Direct Follow-Up:** Click the green **Follow-Up** button. This automatically opens **WhatsApp** with a pre-filled, personalized text message addressed to the customer's phone number, allowing you to close custom sales manually!

---

## 8. Publishing Your Edits to the Internet
Since your website runs on a git codebase:
1. Make your edits and click **Save Changes** in the Admin panel.
2. The server writes your customizations directly into the file `src/lib/dynamic-data.json`.
3. Open your project folder, commit the changes to your git repository, and **push to GitHub** (`git push`).
4. Your hosting server (Vercel, Netlify, or server instance) will automatically build and publish the updated banner images, prices, product descriptions, and active promo codes to the public website!
