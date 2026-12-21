<div align="center">

# 🛍️ bd-shop-starter

**A fast, bilingual Next.js store template built for Bangladesh.**
District & upazila checkout · BD phone validation · Cash on Delivery · ৳ in lakh/crore · English / বাংলা

![Preview](docs/preview.svg)

</div>

---

Most store templates are built for card payments and US addresses. Shops in Bangladesh run on
**Cash on Delivery**, **mobile numbers**, and **district → upazila** addresses, with delivery charges that
change inside and outside Dhaka. This template handles all of that out of the box, so you can launch a
real store in an afternoon.

## Features

- **Bangla & English** – one-tap language switch, Bangla digits (১২৩), Hind Siliguri font, bundled locally
- **All 64 districts and 495+ upazilas** in both languages, plus Dhaka city areas
- **Smart delivery charges** – Dhaka city / Dhaka suburbs / outside Dhaka, plus a free-delivery threshold
- **BD mobile validation** – accepts `017…`, `+880…`, `880…`, Bangla digits, dashes and spaces; detects the operator (GP, Robi, Banglalink, Airtel, Teletalk)
- **Cash on Delivery** checkout, with a payment adapter interface ready for bKash, Nagad or SSLCommerz
- **Taka formatting** – `৳1,52,500` and amounts in words: *এক লক্ষ বায়ান্ন হাজার পাঁচশত টাকা*
- **Safe orders** – prices are always taken from the catalog on the server, never from the browser
- **Orders to anywhere** – each order is POSTed as JSON to your webhook (Google Sheets, Zapier, Make, n8n, GoHighLevel…)
- **Fully responsive** on phone, tablet and desktop
- **No database needed** to start. Tested and typed; the only dependencies are Next.js, React and two bundled font packages

## Quick start

```bash
git clone https://github.com/designerfaisal3/bd-shop-starter.git
cd bd-shop-starter
npm install
cp .env.example .env.local   # optional: add your order webhook
npm run dev
```

Open http://localhost:3000.

## Make it yours

| What | Where |
|---|---|
| Store name, tagline, contact, default language | `store.config.ts` |
| Delivery charges and free-delivery threshold | `store.config.ts` → `delivery` |
| Products | `src/data/products.ts` (images go in `public/products/`) |
| Text and translations | `src/lib/i18n.ts` |
| Where orders go | `ORDER_WEBHOOK_URL` in `.env.local` |
| Online payments | `src/lib/payments.ts` |

### Receiving orders

Set `ORDER_WEBHOOK_URL` and every order is sent as JSON:

```json
{
  "id": "BD-261221-7QKX",
  "customer": { "name": "Rahim Uddin", "phone": "01712345678", "operator": "Grameenphone",
                "district": "Khulna", "upazila": "Dacope", "address": "Bazar Road" },
  "lines": [{ "slug": "clay-water-jug", "name": "Clay Water Jug", "price": 350, "qty": 2, "total": 700 }],
  "zone": "outside_dhaka", "subtotal": 700, "delivery": 120, "total": 820, "payment": "cod"
}
```

Add `ORDER_WEBHOOK_SECRET` to have it sent in the `x-webhook-secret` header. If no webhook is set,
orders are printed to the server log.

## The Bangladesh helpers

Everything lives in `src/lib/bd` and works on its own in any TypeScript project:

```ts
import { parseBdPhone, formatTaka, takaInWords, toBanglaDigits, districts, deliveryZone } from "@/lib/bd";

parseBdPhone("+880 1812-345678");   // { valid: true, local: "01812345678", e164: "+8801812345678", operator: "Robi" }
formatTaka(152500);                  // "৳1,52,500"
formatTaka(152500, "bn");            // "৳ ১,৫২,৫০০"
takaInWords(152500, "bn");           // "এক লক্ষ বায়ান্ন হাজার পাঁচশত টাকা"
toBanglaDigits("Order 2026");        // "Order ২০২৬"
deliveryZone("Dhaka", "Gulshan");    // "dhaka_city"
```

## Deploy

Works anywhere Next.js runs: Vercel, Netlify, a VPS, or Node hosting such as Hostinger.

```bash
npm run build && npm start
```

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm test` | Run the test suite |
| `npm run typecheck` | Check types |

## Roadmap

- [ ] bKash and SSLCommerz payment adapters
- [ ] Product categories and search
- [ ] Order tracking page
- [ ] Optional database (SQLite / Postgres) for orders

Ideas and pull requests are welcome.

## Credits

Built by **Foyzul I.** · © 2026 [Idievo Inc.](https://www.idievo.com) · MIT License

District and upazila data from [nuhil/bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode) (MIT).
