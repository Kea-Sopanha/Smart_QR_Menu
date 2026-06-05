Slide 1 — Title
- Title: POKOLANE
- Subtitle: Smart QR Menu Ordering + Admin Order Management
- Tech: Laravel 10 | React 18 + Redux | Bootstrap 5 | html5-qrcode

Speaker notes:
Hello — I'm [Your Name]. Today I'll demo POKOLANE, a smart QR menu and order-management system. I will show the customer flow and the admin workflow.

---

Slide 2 — Problem & Motivation
- Paper menus and manual order-taking slow restaurants
- Frequent order mistakes and extra staff workload
- Need for faster, contactless, and accurate ordering

Speaker notes:
Explain the typical pain points: slow table turnover, wrong orders, busy staff. Frame the product as a direct solution to these business pains.

---

Slide 3 — Solution Snapshot
- Scan table QR → open digital menu → place order → staff manage orders
- Benefits: faster service, fewer errors, reduced staff friction

Speaker notes:
One-liner: "Scan, order, manage: end-to-end ordering system." Emphasize speed and error reduction.

---

Slide 4 — Customer Features (bullets)
- QR Scan or manual table entry
- Menu organized by categories (Grill, Fry, Soup, Rice, Fast Food, Drink, Beer)
- Add/remove items, adjust quantities
- Special requests per order
- Cart persists in LocalStorage
- Checkout with payment selection and confirmation
- Order status tracking (Pending → Confirmed → Preparing → Ready → Completed)

Speaker notes:
Walk through the customer-facing features quickly, highlighting LocalStorage persistence and status tracking.

---

Slide 5 — Admin Features (bullets)
- Secure role-based login (OWNER / STAFF)
- Dashboard: active orders, revenue, quick stats
- Orders management: filter, view details, update status
- Menu management: add/edit/delete items; toggle availability
- Table management: create tables, generate QR codes, update status

Speaker notes:
Point out owner/staff separation and how an admin updates an order and affects customer view.

---

Slide 6 — Architecture & Data Flow
- Frontend: React + Redux; UI: Bootstrap 5
- Backend: Laravel 10 + MySQL; Auth: Sanctum
- Communication: Axios REST API
- QR Scan: html5-qrcode; QR Generation: qrcode.react
- Real-time: short polling (planned WebSockets upgrade)

Speaker notes:
High-level diagram narration: browser ⇄ API ⇄ DB. Mention that polling is used now and WebSockets are on the roadmap.

---

Slide 7 — Security & Roles
- Authentication: Sanctum tokens
- Role enforcement: OWNER vs STAFF
- Server-side validation for inputs and order updates

Speaker notes:
Short reassurance: role checks on backend protect admin routes; sensitive actions validated server-side.

---

Slide 8 — Demo Plan (what you'll show)
- Customer: Scan QR → Browse → Add to cart → Checkout → Track status
- Admin: Login → Dashboard → Update order → Edit menu → Generate QR

Speaker notes:
Tell audience the demo flow and estimated demo duration (8–10 minutes total).

---

Slide 9 — Live Demo — Customer Flow (step-by-step script)
1. Open app (http://localhost:3000) — show QREntryPage
2. Scan QR or enter table number to load table menu
3. Browse categories (open Grill and Drink) and add two items
4. Open Cart: adjust quantities and add special request "No onions"
5. Refresh to show cart persisted (LocalStorage)
6. Checkout: choose payment method, submit order, note order number and confirmation
7. Open Order Status page to show polling updates

Speaker notes:
Read each step while performing it. If camera blocked, use manual entry and mention it as a fallback.

---

Slide 10 — Live Demo — Admin Flow (step-by-step script)
1. Open admin panel and login (owner@pokolane.com / password123)
2. Show Dashboard: active orders and revenue tiles
3. Open OrdersManagement: open newest order details
4. Change status (Pending → Preparing) and save
5. Switch to customer Order Status page and show status update
6. Open MenuManagement: toggle availability on an item and show customer view
7. Open TableManagement: generate QR code modal for a given table

Speaker notes:
Call out the order id/number and note the immediate feedback loop. Mention latency if using polling.

---

Slide 11 — Troubleshooting (quick fixes)
- Camera permission denied → use manual table entry
- Backend not running → run `php artisan serve` in `laravel`
- Frontend not running → run `npm start` in `react`

Speaker notes:
Keep this slide visible in case of demo hiccups; use it to recover quickly.

---

Slide 12 — Metrics & Impact
- Faster table turnover and reduced staff time
- Fewer wrong orders, better customer experience
- Easier admin control and menu updates

Speaker notes:
Give a concise business outcome summary; mention how future analytics will measure KPI improvements.

---

Slide 13 — Roadmap & Next Steps
- Replace polling with WebSocket push updates
- Integrate payment gateway (Stripe/PayMongo)
- Add kitchen notifications and staff apps
- Add analytics dashboard and reports
- Add multi-language support

Speaker notes:
List priorities and estimated effort briefly.

---

Slide 14 — Q&A & Closing
- Invite questions
- Offer to share repo, setup guide, and a hosted demo

Speaker notes:
Thank the audience and ask if they'd like a deeper code walkthrough or deployment help.

---

Appendix — Local Run Commands
Backend (Laravel):
```bash
cd laravel
composer install
cp .env.example .env
# edit .env to set DB credentials
php artisan key:generate
php artisan migrate --seed
php artisan serve
```
Frontend (React):
```bash
cd react
npm install
# optional: set REACT_APP_API_URL=http://localhost:8000/api
npm start
```

Demo credentials (seeded):
- Owner: owner@pokolane.com / password123
- Staff: staff@pokolane.com / password123

---

Notes:
If you want, I can convert this into a PowerPoint file (.pptx) or a Google Slides-ready outline. Tell me which format you prefer and I will prepare it next.