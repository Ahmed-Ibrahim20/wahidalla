# 💎 Wahed Bellah — Hyper-Premium E-commerce Backend Specification
**Version:** 1.2  
**Architect:** Senior Frontend & Systems Architect (21+ Years Experience)  
**Objective:** Transforming a luxury frontend into a high-performance, data-driven sales engine.

---

## 1. 🏗️ High-Level System Architecture
The backend must be a **State-of-the-Art RESTful or GraphQL API** designed for high throughput, low latency (<100ms), and military-grade security.

- **Stack Recommendation:** Node.js (NestJS) or Go (Fiber) for the API layer.
- **Database:** PostgreSQL (Primary) + Redis (Caching & Session management).
- **Storage:** AWS S3 or Cloudinary for 4K Reels and optimized images.
- **Tracking:** Event-driven architecture for cart abandonment and user behavior analysis.

---

## 2. 🗄️ Database Schema (The "Golden Record")

### A. Core Entities
| Entity | Key Attributes |
| :--- | :--- |
| **Products** | ID, Name (AR/EN), Slug, CategoryID, BasePrice, SalePrice, CostPrice (Internal), StockQty, IsLimited, Rating, SKU. |
| **Media** | ID, ProductID, Type (Image/Video), URL, PosterURL, OrderIndex, AltText. |
| **Categories** | ID, Name, Slug, Description, ParentID, HierarchyLevel. |
| **Orders** | ID, UserID, TotalAmount, ShippingCost, PaymentMethod, Status (Pending, Confirmed, Shipping, Delivered, Cancelled), ReceiptURL (For Bank Transfers). |
| **OrderItems** | ID, OrderID, ProductID, Qty, PriceAtPurchase, CostAtPurchase. |

### B. Financial & Analytics (Accounting Module)
| Entity | Key Attributes |
| :--- | :--- |
| **Expenses** | ID, Category (Marketing, Shipping, Sourcing, Rent), Amount, Date, Description, ReceiptURL. |
| **Transactions** | ID, Type (Revenue/Expense), Amount, RelatedOrderID, Date, Status. |
| **CartTracking** | ID, SessionID, UserID, ProductID, Action (Add/Remove), Timestamp, DeviceInfo, Source (UTM). |

---

## 3. 💳 Payment & Checkout Workflow

### Supported Methods
1. **Cash on Delivery (COD):** standard flow.
2. **Bank/Wallet Transfer (Manual):**
   - User selects "Bank Transfer".
   - System displays account details (Bank, Vodafone Cash, etc.).
   - User uploads a **Photo of the Receipt**.
   - Order remains in `Awaiting Payment Verification` until Admin approves.

### Order Status Flow
`Pending` → `Awaiting Receipt` (for transfers) → `Processing/Verified` → `Shipping` → `Delivered` → `Completed/Paid`.

---

## 4. 🚀 API Endpoints (Master List)

### Public API (Frontend)
- `GET /products`: Filtered by category, price, and "Limited Edition" status.
- `GET /products/:slug`: Deep data including all media arrays and stories.
- `POST /cart/track`: Anonymous event tracking (Product ID, Action) to identify abandonment.
- `POST /orders`: Checkout payload (Customer Info + Items + Payment Method).
- `POST /orders/:id/receipt`: Endpoint for uploading the payment receipt image.

### Admin/Dashboard API
- `GET /admin/analytics`: Real-time sales, net profit, and average order value (AOV).
- `GET /admin/orders`: Filterable list with receipt verification UI.
- `GET /admin/cart-tracking`: Detailed view of active carts and abandoned sessions (who added what).
- `POST /admin/expenses`: Record operational costs for profit calculation.

---

## 5. 🖥️ Hyper-Premium Admin Dashboard Requirements

### A. The "Command Center" (Financial Overview)
- **Net Profit Calculator:** `(Total Revenue - Cost of Goods - Marketing Expenses - Shipping)`.
- **Unit Analytics:** Total pieces sold per SKU vs. remaining stock.
- **Sales Funnel:** Visualizing conversion from "Visit" to "Add to Cart" to "Completed Order".

### B. Verification Center
- A dedicated view for **Receipt Approvals**. Admin views the uploaded photo side-by-side with order details and clicks "Verify".
- Auto-notification (WhatsApp/Email) to the customer once payment is verified.

### C. Customer Intelligence (CRM)
- List of users who added items to the cart but didn't checkout.
- Integration with WhatsApp API to send "Abandoned Cart" reminders manually or automatically.

---

## 6. 🎯 Marketing & SEO Requirements
- **Server-Side Rendering (SSR) Ready:** The API must support fast metadata fetching for SEO.
- **UTM Tracking:** Capture `utm_source`, `utm_medium`, etc., with every order to calculate **Return on Ad Spend (ROAS)**.
- **Webhooks:** For Facebook Pixel and Google Conversion API (CAPI) to track purchases on the server side (bypassing ad blockers).

---

## 7. 🛡️ Security & Performance
- **Image Optimization:** Auto-generate WebP/AVIF versions on the fly.
- **Rate Limiting:** Protect against bot attacks on the checkout endpoint.
- **Encryption:** All financial data and receipt URLs must be served over HTTPS with strict access controls.

---
**Note to Backend Developer:**  
*This is a Luxury Brand. The backend must be as refined as the frontend. Any delay in API response will degrade the premium feel. Focus on caching and database indexing.*
